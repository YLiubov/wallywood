import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPoster } from "../services/api";
import PosterDetails from "../components/molecules/PosterDetails/PosterDetails";
import type { Poster } from "../types";

function PosterDetailsPage() {
  const { id = "" } = useParams();
  const [result, setResult] = useState<{
    id: string;
    poster: Poster | null;
    error: string;
  } | null>(null);

  useEffect(() => {
    getPoster(id)
      .then((poster) => setResult({ id, poster, error: "" }))
      .catch(() =>
        setResult({ id, poster: null, error: "Plakaten blev ikke fundet." }),
      );
  }, [id]);

  const currentResult = result?.id === id ? result : null;
  return (
    <section>
      {!currentResult ? (
        <p>Indlæser plakat...</p>
      ) : currentResult.error || !currentResult.poster ? (
        <p role="alert">
          {currentResult.error || "Plakaten blev ikke fundet."}
        </p>
      ) : (
        <PosterDetails poster={currentResult.poster} />
      )}
    </section>
  );
}
export default PosterDetailsPage;
