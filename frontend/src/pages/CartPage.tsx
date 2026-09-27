import styled from "styled-components";
import trashIcon from "../assets/icons/icon_trash.svg";
import { useCart } from "../hooks/useCart";
import { theme } from "../styles/Theme.styled";
import { Link } from "react-router-dom";

const Page = styled.section`
  padding: 28px 0;
`;
const Item = styled.article`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid ${theme.colors.btncolor};
`;
const ItemDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 56px;
    height: 78px;
    object-fit: cover;
    background: ${theme.colors.btncolor};
  }
`;

const Summary = styled.p`
  margin-top: 20px;
  font-weight: 700;
`;

function CartPage() {
  const { items, removeItem, changeQuantity, subtotal } = useCart();
  return (
    <Page>
      <h1>Indkøbskurv</h1>
      {items.length === 0 ? (
        <p>Din kurv er tom.</p>
      ) : (
        items.map(({ poster, quantity }) => (
          <Item key={poster.id}>
            <ItemDetails>
              {poster.image && <img src={poster.image} alt="" />}
              <div>
                <strong>{poster.name}</strong>
                <p>Kr. {poster.price.toFixed(2).replace(".", ",")}</p>
              </div>
            </ItemDetails>
            <input
              type="number"
              min="1"
              aria-label={`Antal ${poster.name}`}
              value={quantity}
              onChange={(event) =>
                changeQuantity(poster.id, Number(event.target.value))
              }
            />
            <button
              type="button"
              aria-label={`Fjern ${poster.name}`}
              onClick={() => removeItem(poster.id)}
            >
              <img src={trashIcon} alt="" width="18" />
            </button>
          </Item>
        ))
      )}
      {items.length > 0 && (
        <Summary>
          I alt: Kr. {subtotal.toFixed(2).replace(".", ",")}
        </Summary>
      )}
      {items.length === 0 && <Link to="/posters">Se plakater</Link>}
    </Page>
  );
}
export default CartPage;
