import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcrypt";
import { parse } from "csv-parse/sync";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import type {
  CsvCartline,
  CsvGenre,
  CsvPoster,
  CsvPosterGenre,
  CsvUser,
  CsvUserRating,
} from "./types";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });
const csvDirectory = path.join(__dirname, "csv");

// These column names tell the CSV parser which JavaScript type to create.
const integerColumns = new Set([
  "id",
  "width",
  "height",
  "stock",
  "genreId",
  "posterId",
  "userId",
  "quantity",
  "rating",
]);
const floatColumns = new Set(["price"]);
const booleanColumns = new Set(["isActive"]);
const dateColumns = new Set(["createdAt", "updatedAt"]);

function readCsv<T>(filename: string): T[] {
  const filePath = path.join(csvDirectory, filename);
  console.log(`Reading ${filename}...`);

  return parse(fs.readFileSync(filePath, "utf8"), {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    cast(value, context) {
      const column = String(context.column);
      if (value === "") return undefined;
      if (integerColumns.has(column)) return Number.parseInt(value, 10);
      if (floatColumns.has(column)) return Number.parseFloat(value);
      if (booleanColumns.has(column)) return value.toLowerCase() === "true";
      if (dateColumns.has(column)) return new Date(value);
      return value;
    },
  }) as T[];
}

async function main(): Promise<void> {
  const users = readCsv<CsvUser>("users.csv");
  const posters = readCsv<CsvPoster>("posters.csv");
  const genres = readCsv<CsvGenre>("genres.csv");
  const posterGenres = readCsv<CsvPosterGenre>("poster_genres.csv");
  const cartlines = readCsv<CsvCartline>("cartlines.csv");
  const userRatings = readCsv<CsvUserRating>("userRatings.csv");

  console.log("Deleting existing data in reverse relation order...");
  await prisma.userRating.deleteMany();
  await prisma.cartline.deleteMany();
  await prisma.posterGenre.deleteMany();
  await prisma.genre.deleteMany();
  await prisma.poster.deleteMany();
  await prisma.user.deleteMany();

  const hashedUsers = await Promise.all(
    users.map(async (user) => ({
      ...user,
      password: await bcrypt.hash(user.password, 10),
    })),
  );

  console.log(
    `Inserted ${(await prisma.user.createMany({ data: hashedUsers })).count} users`,
  );
  console.log(
    `Inserted ${(await prisma.poster.createMany({ data: posters })).count} posters`,
  );
  console.log(
    `Inserted ${(await prisma.genre.createMany({ data: genres })).count} genres`,
  );
  console.log(
    `Inserted ${(await prisma.posterGenre.createMany({ data: posterGenres })).count} poster_genres`,
  );
  console.log(
    `Inserted ${(await prisma.cartline.createMany({ data: cartlines })).count} cartlines`,
  );
  console.log(
    `Inserted ${(await prisma.userRating.createMany({ data: userRatings })).count} userRatings`,
  );
  console.log("Seeding finished successfully.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
