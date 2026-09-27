import { useEffect, useState } from "react";
import styled from "styled-components";
import curtainImage from "../assets/images/curtain.jpg";
import PosterCard from "../components/molecules/PosterCard/PosterCard";
import { useCart } from "../hooks/useCart";
import { getPosters } from "../services/api";
import type { Poster } from "../types";
import { theme } from "../styles/Theme.styled";

const Page = styled.section`
  padding: 14px 0 28px;
`;

const Banner = styled.img`
  display: block;
  width: 100%;
  height: 190px;
  border-radius: 3px;
  object-fit: cover;
`;

const Heading = styled.h2`
  margin: 18px 0 14px;
  color: ${theme.colors.primary};
  font-size: ${theme.fontSizes.h2};
`;

const Grid = styled.section`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px 42px;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Status = styled.p`
  color: ${theme.colors.text};
`;

function selectRandomPosters(posters: Poster[]) {
  const shuffled = [...posters];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled.slice(0, 4);
}

function HomePage() {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    getPosters()
      .then((loadedPosters) => {
        setPosters(selectRandomPosters(loadedPosters));
        setError("");
      })
      .catch(() => setError("Kunne ikke hente plakater."))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <Page>
      <Banner src={curtainImage} alt="Rødt teatertæppe" />
      <Heading>Fire tilfældige...</Heading>
      {isLoading ? (
        <Status>Indlæser plakater...</Status>
      ) : error ? (
        <Status>{error}</Status>
      ) : (
        <Grid>
          {posters.map((poster) => (
            <PosterCard key={poster.id} poster={poster} onAdd={addItem} />
          ))}
        </Grid>
      )}
    </Page>
  );
}
export default HomePage;
