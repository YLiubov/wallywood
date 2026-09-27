import { AppRouter } from "./router/AppRouter";
import { CartProvider } from "./contexts/CartContext";
import { FavoritesProvider } from "./contexts/FavoritesContext";

const App = () => {
  return (
    <CartProvider>
      <FavoritesProvider>
        <AppRouter />
      </FavoritesProvider>
    </CartProvider>
  );
};

export default App;