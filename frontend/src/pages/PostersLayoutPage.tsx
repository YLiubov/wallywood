import { Outlet } from "react-router-dom";
import { useState } from "react";
import styled from "styled-components";
import GenreList from "../components/organisms/GenreList/GenreList";
import { theme } from "../styles/Theme.styled";

const Layout = styled.div`
  padding: 8px 0 22px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

const Title = styled.h1`
  margin: 0;
  color: ${theme.colors.primary};

  @media (max-width: ${theme.breakpoints.tablet}) and (min-width: ${theme.breakpoints.mobile}) {
    font-size: 28px;
  }
`;

const Sort = styled.select`
  width: 140px;
  padding: 6px 8px;
  color: #b8b8b8;
  border: 1px solid #eeeeee;
  font-size: 13px;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 145px minmax(0, 1fr);
  gap: 32px;
  min-width: 0;

  @media (max-width: ${theme.breakpoints.mobile}) {
    display: block;
  }
`;

const CatalogContent = styled.div`
  min-width: 0;
`;

function PostersLayoutPage() {
  const [sortBy, setSortBy] = useState("name");

  return (
    <Layout>
      <Header>
        <Title>Plakater</Title>
        <Sort
          aria-label="Sorter plakater"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name">Navn</option>
          <option value="price-asc">Laveste pris</option>
          <option value="price-desc">Højeste pris</option>
        </Sort>
      </Header>
      <Content>
        <GenreList />
        <CatalogContent>
          <Outlet context={{ sortBy }} />
        </CatalogContent>
      </Content>
    </Layout>
  );
}

export default PostersLayoutPage;
