import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import styled from "styled-components";
import { useFavorites } from "../../../contexts/FavoritesContext";
import type { Poster } from "../../../types";
import { theme } from "../../../styles/Theme.styled";

const Card = styled.article`
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 14px;
`;

const PosterImage = styled.div`
  width: 100px;
  height: 148px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: ${theme.colors.btncolor};
  font-size: 12px;
  text-align: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ImageFallback = styled.span`
  padding: 8px;
`;

const Content = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
`;

const Description = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.35;
`;

const Genres = styled.p`
  margin: auto 0 0;
  font-size: 11px;
`;

const DetailsLink = styled(Link)`
  padding: 5px 16px;
  background: ${theme.colors.btncolor};
  border: 1px solid ${theme.colors.text};
  border-radius: 2px;
  font-size: 11px;
  text-decoration: none;
`;

const AddButton = styled.button`
  padding: 5px 16px;
  color: ${theme.colors.text};
  background: ${theme.colors.btncolor};
  border: 1px solid ${theme.colors.text};
  border-radius: 2px;
  cursor: pointer;
  font-size: 11px;

  &:hover {
    background: ${theme.colors.primary};
  }
`;

const FavoriteButton = styled(AddButton)<{ $isFavorite: boolean }>`
  color: ${({ $isFavorite }) => ($isFavorite ? theme.colors.primary : theme.colors.text)};
`;

type Props = { poster: Poster; onAdd: (poster: Poster) => void };

function PosterCard({ poster, onAdd }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(poster.id);
  const genreNames =
    poster.genres?.map(({ genre }) => genre.title).join(", ") || "Film";

  return (
    <Card>
      <PosterImage>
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
          <ImageFallback>{poster.name}</ImageFallback>
        )}
        {poster.image && (
          <ImageFallback hidden>{poster.name}</ImageFallback>
        )}
      </PosterImage>
      <Content>
        <Title>{poster.name}</Title>
        <Description>
          {poster.description ?? "Filmplakat fra Wallywood."}
        </Description>
        <Genres>Genre: {genreNames}</Genres>
        <DetailsLink
          to={`/posters/${poster.genres?.[0]?.genre.slug ?? "all"}/${poster.slug}`}
        >
          Læs mere
        </DetailsLink>
        <AddButton type="button" onClick={() => onAdd(poster)}>
          Tilføj til kurv
        </AddButton>
        <FavoriteButton
          type="button"
          $isFavorite={favorite}
          aria-label={`${favorite ? "Fjern" : "Føj"} ${poster.name} ${favorite ? "fra" : "til"} favoritter`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(poster.id)}
        >
          <FiHeart aria-hidden="true" />
        </FavoriteButton>
      </Content>
    </Card>
  );
}

export default PosterCard;
