import styled from "styled-components";
import { theme } from "../styles/Theme.styled";

const Page = styled.section`
  max-width: 620px;
  padding: 28px 0;

  p {
    margin: 0 0 14px;
    line-height: 1.5;
  }

  h1 {
    color: ${theme.colors.primary};
  }
`;

export default function ContactPage() {
  return (
    <Page>
      <h1>Kontakt os</h1>
      <p>Har du spørgsmål om en plakat eller din bestilling? Vi hjælper gerne.</p>
      <p>
        Email: <a href="mailto:info@wallywood.dk">info@wallywood.dk</a>
      </p>
      <p>
        Telefon: <a href="tel:+4598123456">+45 9812 3456</a>
      </p>
      <p>Øster Uttrupvej 1, 9000 Aalborg</p>
      <p>
        <a href="mailto:info@wallywood.dk?subject=Sp%C3%B8rgsm%C3%A5l%20til%20Wallywood">
          Skriv en besked
        </a>
      </p>
    </Page>
  );
}
