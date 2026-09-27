import { BrowserRouter, Route, Routes } from "react-router-dom";
import styled from "styled-components";
import Footer from "../components/organisms/Footer/Footer";
import Header from "../components/organisms/Header/Header";
import CartPage from "../pages/CartPage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import FavoritesPage from "../pages/FavoritesPage";
import GenrePostersPage from "../pages/GenrePostersPage";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import PosterDetailsPage from "../pages/PosterDetailsPage";
import PostersPage from "../pages/PostersPage";
import PostersLayoutPage from "../pages/PostersLayoutPage";
import PosterRouteDetailsPage from "../pages/PosterRouteDetailsPage";
import { theme } from "../styles/Theme.styled";

const Page = styled.div`
  min-height: 100vh;
  background: ${theme.colors.bgcolor};
`;

const Container = styled.div`
  width: min(75%, 1126px);
  min-height: 100vh;
  margin: 0 auto;
  padding: 0 30px;
  background: ${theme.colors.white};
  display: flex;
  flex-direction: column;

  @media (max-width: ${theme.breakpoints.mobile}) {
    width: 90%;
    padding: 0 16px;
  }
`;

const Main = styled.main`
  flex: 1;
`;

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Page>
        <Container>
          <Header />
          <Main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/posters" element={<PostersLayoutPage />}>
                <Route index element={<PostersPage />} />
                <Route path=":genreSlug" element={<GenrePostersPage />} />
                <Route
                  path=":genreSlug/:posterSlug"
                  element={<PosterRouteDetailsPage />}
                />
                <Route path="id/:id" element={<PosterDetailsPage />} />
              </Route>
              <Route path="/cart" element={<CartPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<p>Stran ikke fundet.</p>} />
            </Routes>
          </Main>
          <Footer />
        </Container>
      </Page>
    </BrowserRouter>
  );
};
