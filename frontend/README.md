# Wallywood frontend

React, TypeScript, Vite, React Router, and styled-components frontend for the
Wallywood poster shop. Poster and genre data come from the REST API in
`../backend`; the shopping cart and favorites are shared app contexts persisted
in the browser's local storage.

## Run locally

Start and seed the backend first; see [`../backend/README.md`](../backend/README.md)
for its environment setup and commands. Then start the frontend:

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` and `/images` requests to `http://localhost:3000`.

## Routes

- `/` — home page with a random selection of posters
- `/posters` — poster catalog with genre filters and sorting
- `/posters/:genreSlug/:posterSlug` — poster details
- `/cart` — persisted shopping cart
- `/favorites` — persisted favorite posters
- `/about`, `/contact`, `/login` — store information and login

## Checks

```bash
npm run lint
npm run build
```
