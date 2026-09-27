import { useEffect, useState } from "react";
import { getGenres } from "../services/api";
import type { Genre } from "../types";

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getGenres()
      .then((loadedGenres) => {
        setGenres(loadedGenres);
        setError("");
      })
      .catch(() => setError("Kunne ikke hente genrer."))
      .finally(() => setIsLoading(false));
  }, []);

  return { genres, isLoading, error };
}
