import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import styled from "styled-components";
import { useFavorites } from "../../../contexts/FavoritesContext";
import type { Poster } from "../../../types";
import { theme } from "../../../styles/Theme.styled";

const Card = styled.article`
  min-width: 0;
  text-align: center;
`;

const ImageBox = styled.div`
  width: 100%;
  aspect-ratio: 0.72;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: ${theme.colors.btncolor};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Fallback = styled.span`
  padding: 12px;
`;

const Title = styled.h3`
  margin: 8px 0 2px;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 700;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 12px;
    margin-top: 6px;
  }
`;

const Price = styled.p`
  margin: 0 0 6px;
  font-size: 14px;
  line-height: 1.2;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 12px;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 5px;
`;

const Action = styled.button`
  min-height: 21px;
  padding: 2px 12px;
  color: ${theme.colors.text};
  background: ${theme.colors.btncolor};
  border: 1px solid ${theme.colors.text};
  border-radius: 2px;
  cursor: pointer;
  font-size: 13px;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    padding: 2px 10px;
    font-size: 12px;
  }

  &:hover {
    background: ${theme.colors.primary};
  }
`;

const FavoriteAction = styled(Action)<{ $isFavorite: boolean }>`
  color: ${({ $isFavorite }) => ($isFavorite ? theme.colors.primary : theme.colors.text)};
`;

type Props = {
  poster: Poster;
  onAdd: (poster: Poster) => void;
};

function CatalogPosterCard({ poster, onAdd }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(poster.id);

  return (
    <Card>
      <Link to={`/posters/${poster.genres?.[0]?.genre.slug ?? "all"}/${poster.slug}`}>
        <ImageBox>
          {poster.image ? (
            <img
              src={poster.image}
              alt={poster.name}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.nextElementSibling?.removeAttribute("hidden");
              }}
            />
          ) : (
            <Fallback>{poster.name}</Fallback>
          )}
          {poster.image && <Fallback hidden>{poster.name}</Fallback>}
        </ImageBox>
      </Link>
      <Title>{poster.name}</Title>
      <Price>Kr. {poster.price.toFixed(2).replace(".", ",")}</Price>
      <Actions>
        <Action type="button" onClick={() => onAdd(poster)}>
          Læg i kurv
        </Action>
        <FavoriteAction
          type="button"
          $isFavorite={favorite}
          aria-label={`${favorite ? "Fjern" : "Føj"} ${poster.name} ${favorite ? "fra" : "til"} favoritter`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(poster.id)}
        >
          <FiHeart aria-hidden="true" />
        </FavoriteAction>
      </Actions>
    </Card>
  );
}

export default CatalogPosterCard;
