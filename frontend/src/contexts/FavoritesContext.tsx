import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

const storageKey = "wallywood-favorites";

function readFavorites(): number[] {
  const savedFavorites = localStorage.getItem(storageKey);
  if (!savedFavorites) return [];

  try {
    const parsed: unknown = JSON.parse(savedFavorites);
    if (
      Array.isArray(parsed) &&
      parsed.every((id): id is number => Number.isInteger(id) && id > 0)
    ) {
      return parsed;
    }
  } catch (error) {
    console.error("Could not read saved favorites.", error);
  }

  console.error("The saved favorites have an invalid format.");
  return [];
}

type FavoritesContextValue = {
  favorites: number[];
  isFavorite: (posterId: number) => boolean;
  toggleFavorite: (posterId: number) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>(readFavorites);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(posterId: number) {
    setFavorites((current) =>
      current.includes(posterId)
        ? current.filter((id) => id !== posterId)
        : [...current, posterId],
    );
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite: (posterId) => favorites.includes(posterId),
        toggleFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
