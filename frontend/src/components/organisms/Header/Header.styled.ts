import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { theme } from "../../../styles/Theme.styled";

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 0 10px;
  background: ${theme.colors.white};
  border-bottom: 1px solid ${theme.colors.btncolor};

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 8px;
    padding: 10px 0 8px;
  }
`;

export const Logo = styled(NavLink)`
  display: block;
  text-decoration: none;

  img {
    display: block;
    width: 190px;
    max-width: 100%;
    height: auto;
  }

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    img {
      width: 160px;
    }
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  @media (min-width: ${theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const Navigation = styled.nav`
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 11;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 170px;
  padding: 14px 18px;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.btncolor};
  box-shadow: 0 4px 10px rgb(0 0 0 / 12%);

  @media (min-width: ${theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const DesktopNavigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 26px;

  @media (max-width: ${theme.breakpoints.mobile}) {
    display: none;
  }

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 18px;
  }
`;

export const NavigationLink = styled(NavLink)`
  color: ${theme.colors.text};
  font-size: 16px;
  text-transform: uppercase;
  text-decoration: none;

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 13px;
  }

  &.active,
  &:hover {
    color: ${theme.colors.primary};
  }
`;

export const CartIcon = styled.img`
  width: 18px;
  height: 18px;
`;

export const CartLink = styled(NavigationLink)`
  display: inline-flex;
  align-items: center;
  gap: 5px;
`;

export const CartCount = styled.span`
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 9px;
  color: ${theme.colors.white};
  background: ${theme.colors.primary};
  font-size: 11px;
`;

export const MenuButton = styled.button`
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  color: ${theme.colors.text};
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 24px;
`;
