import { useState } from "react";
import cartIcon from "../../../assets/icons/icon_cart.svg";
import logo from "../../../assets/images/wallywood-logo.png";
import { FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../../../hooks/useCart";
import {
  CartCount,
  CartIcon,
  CartLink,
  DesktopNavigation,
  HeaderActions,
  HeaderWrapper,
  Logo,
  MenuButton,
  Navigation,
  NavigationLink,
} from "./Header.styled";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <HeaderWrapper>
      <Logo to="/">
        <img src={logo} alt="WALLYWOOD" />
      </Logo>
      <HeaderActions>
        <CartLink to="/cart" aria-label={`Indkøbskurv, ${totalItems} varer`}>
          <CartIcon src={cartIcon} alt="" />
          {totalItems > 0 && <CartCount>{totalItems}</CartCount>}
        </CartLink>
        <MenuButton
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </MenuButton>
      </HeaderActions>
      <DesktopNavigation aria-label="Main navigation">
        <NavigationLink to="/">Forside</NavigationLink>
        <NavigationLink to="/posters">Plakater</NavigationLink>
        <NavigationLink to="/favorites">Favoritter</NavigationLink>
        <NavigationLink to="/about">Om os</NavigationLink>
        <NavigationLink to="/contact">Kontakt os</NavigationLink>
        <NavigationLink to="/login">Login</NavigationLink>
        <CartLink to="/cart" aria-label={`Indkøbskurv, ${totalItems} varer`}>
          <CartIcon src={cartIcon} alt="" />
          {totalItems > 0 && <CartCount>{totalItems}</CartCount>}
        </CartLink>
      </DesktopNavigation>
      {isMenuOpen && (
        <Navigation aria-label="Main navigation">
          <NavigationLink to="/" onClick={() => setIsMenuOpen(false)}>
            Forside
          </NavigationLink>
          <NavigationLink to="/posters" onClick={() => setIsMenuOpen(false)}>
            Plakater
          </NavigationLink>
          <NavigationLink to="/favorites" onClick={() => setIsMenuOpen(false)}>
            Favoritter
          </NavigationLink>
          <NavigationLink to="/about" onClick={() => setIsMenuOpen(false)}>
            Om os
          </NavigationLink>
          <NavigationLink to="/contact" onClick={() => setIsMenuOpen(false)}>
            Kontakt os
          </NavigationLink>
          <NavigationLink to="/login" onClick={() => setIsMenuOpen(false)}>
            Login
          </NavigationLink>
        </Navigation>
      )}
    </HeaderWrapper>
  );
}

export default Header;
