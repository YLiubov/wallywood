# Wallywood REST API

Wallywood is a beginner-friendly REST API for a poster shop. It uses Node.js,
TypeScript, Express, Prisma 7, SQLite, bcrypt password hashing, JWT authentication,
and CSV-based database seeding. The source code follows a simple MVC structure.

## Installation

Requirements: Node.js 20.19 or newer and npm.

```bash
cd wallywood/backend
npm install
npm run generate
npm run seed
npm run build
npm run dev
```

The API runs at `http://localhost:3000` by default.

## Environment variables

Create `.env` in the `backend` directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="replace-this-with-a-long-random-secret"
PORT=3000
```

Do not commit the real `.env` file or a production JWT secret.

## Commands

- `npm run dev` starts the development server with automatic reload.
- `npm run build` compiles TypeScript into `dist/`.
- `npm start` starts the compiled server.
- `npm run migrate -- --name migration_name` creates and applies a migration.
- `npm run generate` generates the Prisma client.
- `npm run seed` reloads the database from the CSV files.
- `npm run generate:poster-art` generates the catalog's original SVG poster art.
- `npm run catalog:check` validates catalog CSVs and image files without writing to the database.
- `npm run catalog:import` imports posters, genres, and their links while preserving users, cartlines, and ratings.

`npm run seed` deletes and recreates users, cartlines, ratings, posters, genres, and
poster-genre links. Use `catalog:import` for a catalog-only refresh when existing
account and order-related data must be preserved.

## Authentication

Login endpoint: `POST /api/login`

Seeded administrator:

- Email: `admin@wallywood.com`
- Password: `password`

Example login body:

```json
{
  "email": "admin@wallywood.com",
  "password": "password"
}
```

Copy the returned `accessToken`. For protected requests, add this header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

GET endpoints are public. POST, PUT, and DELETE endpoints require an authenticated
user with the `ADMIN` role.

## API overview

All resources use the same REST pattern:

| Resource | Collection URL | Single-item URL |
| --- | --- | --- |
| Users | `/api/users` | `/api/users/:id` |
| Posters | `/api/posters` | `/api/posters/:id` |
| Genres | `/api/genres` | `/api/genres/:id` |
| Poster genres | `/api/posterGenres` | `/api/posterGenres/:genreId/:posterId` |
| Cartlines | `/api/cartlines` | `/api/cartlines/:id` |
| User ratings | `/api/userRatings` | `/api/userRatings/:id` |

- `GET` collection: list all records.
- `GET` single item: fetch one record.
- `POST` collection: create a record (admin only).
- `PUT` single item: update a record (admin only).
- `DELETE` single item: delete a record (admin only).

PosterGenre has a composite key, so both `genreId` and `posterId` appear in its
single-item URL.

## Postman documentation

[Postman documentation link — add published collection URL here](https://www.postman.com/)
