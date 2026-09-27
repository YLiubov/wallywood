import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGenres } from "../../../hooks/useGenres";
import { theme } from "../../../styles/Theme.styled";

const List = styled.nav`
  position: relative;
  width: 100%;
  max-width: 100%;
`;

const DesktopList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 145px;
  min-height: 390px;
  padding-right: 20px;
  border-right: 1px solid ${theme.colors.btncolor};
  font-size: 14px;
  line-height: 1.2;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 12px;
    gap: 3px;
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    display: none;
  }
`;

const FilterTitle = styled.strong`
  font-size: 20px;
  line-height: 1.2;
`;

const MobileFilter = styled.div`
  display: none;

  @media (max-width: ${theme.breakpoints.mobile}) {
    display: block;
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  width: max-content;
  max-width: 100%;
  gap: 12px;
  padding: 0;
  color: ${theme.colors.text};
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 24px;
  font-weight: 700;
  color: ${theme.colors.primary};
  text-align: left;
`;

const Arrow = styled.span<{ $isOpen: boolean }>`
  display: grid;
  place-items: center;
  font-size: 22px;
  transform: rotate(${({ $isOpen }) => ($isOpen ? "180deg" : "0deg")});
  transition: transform 0.2s ease;
`;

const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 2px);
  left: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 140px;
  padding: 10px;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.btncolor};
  box-shadow: 0 4px 10px rgb(0 0 0 / 12%);
`;

const GenreLink = styled(NavLink)`
  color: ${theme.colors.text};
  font-size: 14px;
  line-height: 1.2;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 12px;
  }

  &.active {
    color: ${theme.colors.primary};
  }
`;

const FavoritesLink = styled(Link)`
  color: ${theme.colors.text};
  font-size: 14px;
  line-height: 1.2;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

function GenreList() {
  const { genres, isLoading, error } = useGenres();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <List aria-label="Genres">
      <DesktopList>
        <FilterTitle>Filtre</FilterTitle>
        <strong>Genre</strong>
        {isLoading && <span>Indlæser genrer...</span>}
        {error && <span>{error}</span>}
        {!isLoading &&
          !error &&
          genres.map((genre) => (
            <GenreLink key={genre.slug} to={`/posters/${genre.slug}`}>
              {genre.title}
            </GenreLink>
          ))}
        <strong>Favoritter</strong>
        <FavoritesLink to="/favorites">Se favoritter</FavoritesLink>
      </DesktopList>
      <MobileFilter>
        <FilterButton
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          Filtre
          <Arrow $isOpen={isOpen} aria-hidden="true">
            <FiChevronDown />
          </Arrow>
        </FilterButton>
        {isOpen && (
          <Dropdown>
            <GenreLink to="/posters" end onClick={() => setIsOpen(false)}>
              Alle plakater
            </GenreLink>
            <FavoritesLink to="/favorites">Favoritter</FavoritesLink>
            {isLoading && <span>Indlæser genrer...</span>}
            {error && <span>{error}</span>}
            {!isLoading &&
              !error &&
              genres.map((genre) => (
                <GenreLink
                  key={genre.slug}
                  to={`/posters/${genre.slug}`}
                  onClick={() => setIsOpen(false)}
                >
                  {genre.title}
                </GenreLink>
              ))}
          </Dropdown>
        )}
      </MobileFilter>
    </List>
  );
}

export default GenreList;
