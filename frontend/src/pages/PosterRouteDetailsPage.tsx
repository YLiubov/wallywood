import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import PosterDetails from "../components/molecules/PosterDetails/PosterDetails";
import { getPosters } from "../services/api";
import type { Poster } from "../types";

const Page = styled.section`
  padding: 28px 0;
`;

function PosterRouteDetailsPage() {
  const { posterSlug } = useParams();
  const [result, setResult] = useState<{
    slug: string | undefined;
    poster: Poster | null;
    error: string;
  } | null>(null);

  useEffect(() => {
    getPosters()
      .then((posters) => {
        const match = posters.find((item) => item.slug === posterSlug);
        setResult({
          slug: posterSlug,
          poster: match ?? null,
          error: match ? "" : "Plakaten blev ikke fundet.",
        });
      })
      .catch(() => {
        setResult({
          slug: posterSlug,
          poster: null,
          error: "Kunne ikke hente plakaten. Prøv igen senere.",
        });
      })
  }, [posterSlug]);

  const currentResult = result?.slug === posterSlug ? result : null;
  return (
    <Page>
      {!currentResult ? (
        <p>Indlæser plakat...</p>
      ) : currentResult.error || !currentResult.poster ? (
        <p role="alert">
          {currentResult.error || "Plakaten blev ikke fundet."}
        </p>
      ) : (
        <PosterDetails poster={currentResult.poster} />
      )}
    </Page>
  );
}

export default PosterRouteDetailsPage;
