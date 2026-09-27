import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import styled from "styled-components";
import CatalogPosterCard from "../components/molecules/CatalogPosterCard/CatalogPosterCard";
import { useCart } from "../hooks/useCart";
import { getPosters } from "../services/api";
import { theme } from "../styles/Theme.styled";
import type { Poster } from "../types";

const Heading = styled.h2`
  margin: 0 0 18px;
  font-size: 20px;
  line-height: 1.2;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 18px;
  }
`;

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px 34px;

  @media (max-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 22px;
  }
`;

function GenrePostersPage() {
  const { genreSlug } = useParams();
  const { sortBy } = useOutletContext<{ sortBy: string }>();
  const [posters, setPosters] = useState<Poster[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    getPosters()
      .then(setPosters)
      .catch(() => setError("Kunne ikke hente plakater. Prøv igen senere."))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredPosters = [...(genreSlug
    ? posters.filter((poster) =>
        poster.genres?.some(({ genre }) => genre.slug === genreSlug),
      )
    : posters
  )].sort((first, second) => {
    if (sortBy === "price-asc") return first.price - second.price;
    if (sortBy === "price-desc") return second.price - first.price;
    return first.name.localeCompare(second.name);
  });

  return (
    <>
      <Heading>
        {genreSlug
          ? `${genreSlug.charAt(0).toUpperCase()}${genreSlug.slice(1)} - ${filteredPosters.length} plakater`
          : `${posters.length} plakater`}
      </Heading>
      {isLoading ? (
        <p>Indlæser plakater...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : filteredPosters.length === 0 ? (
        <p>Der blev ikke fundet plakater i denne kategori.</p>
      ) : (
        <Grid>
          {filteredPosters.map((poster) => (
            <CatalogPosterCard key={poster.id} poster={poster} onAdd={addItem} />
          ))}
        </Grid>
      )}
    </>
  );
}

export default GenrePostersPage;
