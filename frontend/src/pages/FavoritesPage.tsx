import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import CatalogPosterCard from "../components/molecules/CatalogPosterCard/CatalogPosterCard";
import { useCart } from "../hooks/useCart";
import { useFavorites } from "../contexts/FavoritesContext";
import { getPosters } from "../services/api";
import type { Poster } from "../types";
import { theme } from "../styles/Theme.styled";

const Page = styled.section`
  padding: 24px 0;
`;

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px 34px;

  @media (max-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const { addItem } = useCart();
  const [posters, setPosters] = useState<Poster[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getPosters()
      .then(setPosters)
      .catch(() => setError("Kunne ikke hente favoritter. Prøv igen senere."))
      .finally(() => setIsLoading(false));
  }, []);

  const favoritePosters = posters.filter((poster) =>
    favorites.includes(poster.id),
  );

  return (
    <Page>
      <h1>Favoritter</h1>
      {isLoading ? (
        <p>Indlæser favoritter...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : favoritePosters.length === 0 ? (
        <p>
          Du har ikke gemt nogen plakater endnu. <Link to="/posters">Se plakater</Link>
        </p>
      ) : (
        <Grid>
          {favoritePosters.map((poster) => (
            <CatalogPosterCard
              key={poster.id}
              poster={poster}
              onAdd={addItem}
            />
          ))}
        </Grid>
      )}
    </Page>
  );
}
