import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import path from "node:path";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import posterRoutes from "./routes/posterRoutes";
import genreRoutes from "./routes/genreRoutes";
import posterGenreRoutes from "./routes/posterGenreRoutes";
import cartlineRoutes from "./routes/cartlineRoutes";
import userRatingRoutes from "./routes/userRatingRoutes";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use("/images", (req, res, next) => {
  if (req.path.endsWith(".jpg")) {
    req.url = `${req.path.slice(0, -4)}.svg`;
  }
  next();
});
app.use("/images", express.static(path.resolve(process.cwd(), "public/images")));

app.get("/", (_req, res) => res.json({ message: "Welcome to the Wallywood API" }));
app.use("/api", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posters", posterRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/posterGenres", posterGenreRoutes);
app.use("/api/cartlines", cartlineRoutes);
app.use("/api/userRatings", userRatingRoutes);

// Return JSON for unexpected errors.
app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
});

app.listen(port, () => console.log(`Wallywood API running at http://localhost:${port}`));
