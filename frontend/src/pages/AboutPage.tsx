import styled from "styled-components";
import { theme } from "../styles/Theme.styled";

const Page = styled.section`
  max-width: 760px;
  padding: 28px 0;

  p {
    margin: 0 0 16px;
    line-height: 1.6;
  }

  h1 {
    color: ${theme.colors.primary};
  }
`;

export default function AboutPage() {
  return (
    <Page>
      <h1>Om Wallywood</h1>
      <p>
        Wallywood startede som en samling af filmplakater i en kælder i
        Aalborg. I dag sælger vi plakater fra hele filmhistorien til folk, der
        gerne vil have en bid af det store lærred hjem på væggen.
      </p>
      <p>
        Vores katalog spænder fra klassiske westerns til nye science
        fiction-film. Alle plakater trykkes på tykt mat papir og sendes
        forsvarligt pakket.
      </p>
      <p>
        Vi er et lille hold af filmentusiaster. Har du et ønske til en plakat,
        du ikke kan finde, så <a href="mailto:info@wallywood.dk">skriv til os</a>.
      </p>
    </Page>
  );
}
