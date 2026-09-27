import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import styled from "styled-components";
import { useCart } from "../../../hooks/useCart";
import { useFavorites } from "../../../contexts/FavoritesContext";
import type { Poster } from "../../../types";
import { theme } from "../../../styles/Theme.styled";

const Details = styled.article`
  display: grid;
  grid-template-columns: minmax(180px, 0.8fr) 1fr;
  gap: 30px;
  padding: 26px 0;

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const PosterImage = styled.img`
  display: block;
  width: 100%;
  max-width: 390px;
  aspect-ratio: 0.72;
  object-fit: cover;
  background: ${theme.colors.btncolor};
`;

const ImageFallback = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  max-width: 390px;
  aspect-ratio: 0.72;
  padding: 16px;
  background: ${theme.colors.btncolor};
  text-align: center;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
`;

const Action = styled.button`
  padding: 8px 16px;
  color: ${theme.colors.text};
  background: ${theme.colors.btncolor};
  border: 1px solid ${theme.colors.text};
  border-radius: 2px;
  cursor: pointer;

  &:hover {
    background: ${theme.colors.primary};
  }
`;

type Props = { poster: Poster };

export default function PosterDetails({ poster }: Props) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(poster.id);

  return (
    <Details>
      <div>
        {poster.image ? (
          <PosterImage src={poster.image} alt={poster.name} />
        ) : (
          <ImageFallback role="img" aria-label={poster.name}>
            {poster.name}
          </ImageFallback>
        )}
      </div>
      <div>
        <Link to="/posters">← Tilbage til plakater</Link>
        <h1>{poster.name}</h1>
        <p>{poster.description ?? "Filmplakat fra Wallywood."}</p>
        {poster.genres && poster.genres.length > 0 && (
          <p>
            Genre:{" "}
            {poster.genres.map(({ genre }, index) => (
              <span key={genre.id}>
                {index > 0 && ", "}
                <Link to={`/posters/${genre.slug}`}>{genre.title}</Link>
              </span>
            ))}
          </p>
        )}
        <p>
          {poster.width} × {poster.height} cm
        </p>
        <strong>Kr. {poster.price.toFixed(2).replace(".", ",")}</strong>
        <Actions>
          <Action type="button" onClick={() => addItem(poster)}>
            Tilføj til kurv
          </Action>
          <Action
            type="button"
            aria-pressed={favorite}
            onClick={() => toggleFavorite(poster.id)}
          >
            <FiHeart aria-hidden="true" />{" "}
            {favorite ? "Fjern fra favoritter" : "Føj til favoritter"}
          </Action>
        </Actions>
      </div>
    </Details>
  );
}
