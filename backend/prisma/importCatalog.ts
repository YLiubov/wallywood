import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });
const csvDirectory = path.join(__dirname, "csv");
const imageDirectory = path.resolve(process.cwd(), "public/images");

type CsvRow = Record<string, string>;

function readCsv(filename: string): CsvRow[] {
  return parse(fs.readFileSync(path.join(csvDirectory, filename), "utf8"), {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as CsvRow[];
}

function assertUnique(values: Array<string | number>, label: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`${label} contains duplicate IDs.`);
  }
}

function imagePathForUrl(imageUrl: string): string {
  if (!imageUrl.startsWith("/images/")) {
    throw new Error(`Poster image must use /images/: ${imageUrl}`);
  }

  const filename = path.basename(imageUrl);
  const supportedFilename = /^[a-z0-9-]+\.(svg|jpg)$/.test(filename);
  if (!supportedFilename || imageUrl !== `/images/${filename}`) {
    throw new Error(`Invalid poster image path: ${imageUrl}`);
  }

  const resolvedPath = path.resolve(
    imageDirectory,
    filename.endsWith(".jpg") ? `${filename.slice(0, -4)}.svg` : filename,
  );
  if (!resolvedPath.startsWith(`${imageDirectory}${path.sep}`)) {
    throw new Error(`Poster image path escapes the image directory: ${imageUrl}`);
  }
  return resolvedPath;
}

async function main(): Promise<void> {
  const genres = readCsv("genres.csv").map((row) => ({
    id: Number(row.id),
    title: row.title,
    slug: row.slug,
    createdAt: new Date(row.createdAt),
    updatedAt: new Date(row.updatedAt),
  }));
  const posters = readCsv("posters.csv").map((row) => ({
    id: Number(row.id),
    name: row.name,
    slug: row.slug,
    description: row.description || null,
    image: row.image || null,
    width: Number(row.width),
    height: Number(row.height),
    price: Number(row.price),
    stock: Number(row.stock),
    createdAt: new Date(row.createdAt),
    updatedAt: new Date(row.updatedAt),
  }));
  const posterGenres = readCsv("poster_genres.csv").map((row) => ({
    genreId: Number(row.genreId),
    posterId: Number(row.posterId),
  }));

  if (genres.length !== 10 || posters.length !== 40) {
    throw new Error(`Expected 10 genres and 40 posters; found ${genres.length} and ${posters.length}.`);
  }
  if (posterGenres.length !== 40) {
    throw new Error(`Expected 40 poster-genre links; found ${posterGenres.length}.`);
  }

  assertUnique(genres.map(({ id }) => id), "Genre IDs");
  assertUnique(posters.map(({ id }) => id), "Poster IDs");
  assertUnique(posters.map(({ slug }) => slug), "Poster slugs");

  const genreIds = new Set(genres.map(({ id }) => id));
  const posterIds = new Set(posters.map(({ id }) => id));
  const linkCountByPoster = new Map<number, number>();
  const linkCountByGenre = new Map<number, number>();

  for (const relation of posterGenres) {
    if (!genreIds.has(relation.genreId) || !posterIds.has(relation.posterId)) {
      throw new Error(`Invalid poster-genre link: ${relation.genreId},${relation.posterId}`);
    }
    linkCountByPoster.set(relation.posterId, (linkCountByPoster.get(relation.posterId) ?? 0) + 1);
    linkCountByGenre.set(relation.genreId, (linkCountByGenre.get(relation.genreId) ?? 0) + 1);
  }
  if (posters.some(({ id }) => linkCountByPoster.get(id) !== 1)) {
    throw new Error("Every catalog poster must have exactly one primary genre.");
  }
  if (genres.some(({ id }) => linkCountByGenre.get(id) !== 4)) {
    throw new Error("Every catalog genre must have exactly four posters.");
  }

  for (const poster of posters) {
    if (!poster.image || !fs.existsSync(imagePathForUrl(poster.image))) {
      throw new Error(`Missing image for ${poster.name}: ${poster.image}`);
    }
  }

  const [existingPosters, existingGenres] = await Promise.all([
    prisma.poster.findMany({ select: { id: true, slug: true } }),
    prisma.genre.findMany({ select: { id: true, slug: true } }),
  ]);
  const catalogById = new Map(posters.map(({ id, slug }) => [id, slug]));
  const genresById = new Map(genres.map(({ id, slug }) => [id, slug]));

  for (const existing of existingPosters) {
    if (catalogById.get(existing.id) !== existing.slug) {
      throw new Error(`Existing poster ${existing.id} (${existing.slug}) does not match the catalog; refusing to overwrite it.`);
    }
  }
  for (const existing of existingGenres) {
    if (!genresById.has(existing.id) || (existing.id > 3 && genresById.get(existing.id) !== existing.slug)) {
      throw new Error(`Existing genre ${existing.id} (${existing.slug}) is outside the expected catalog; refusing to replace it.`);
    }
  }

  const applyChanges = process.argv.includes("--apply");
  if (!applyChanges) {
    console.log("Catalog checks passed. Database unchanged. Run with --apply to import.");
    return;
  }

  const before = await prisma.$transaction([
    prisma.user.count(),
    prisma.cartline.count(),
    prisma.userRating.count(),
  ]);

  await prisma.$transaction(async (transaction) => {
    for (const genre of genres) {
      await transaction.genre.upsert({
        where: { id: genre.id },
        update: genre,
        create: genre,
      });
    }

    for (const poster of posters) {
      await transaction.poster.upsert({
        where: { id: poster.id },
        update: poster,
        create: poster,
      });
    }

    await transaction.posterGenre.deleteMany();
    await transaction.posterGenre.createMany({ data: posterGenres });
  });

  const [posterCount, genreCount, relationCount, userCount, cartlineCount, ratingCount] =
    await prisma.$transaction([
      prisma.poster.count(),
      prisma.genre.count(),
      prisma.posterGenre.count(),
      prisma.user.count(),
      prisma.cartline.count(),
      prisma.userRating.count(),
    ]);

  if (
    posterCount !== 40 ||
    genreCount !== 10 ||
    relationCount !== 40 ||
    userCount !== before[0] ||
    cartlineCount !== before[1] ||
    ratingCount !== before[2]
  ) {
    throw new Error("Post-import verification failed.");
  }

  console.log(
    `Imported ${posterCount} posters, ${genreCount} genres, and ${relationCount} links. Existing users, cartlines, and ratings were preserved.`,
  );
}

main()
  .catch((error) => {
    console.error("Catalog import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
