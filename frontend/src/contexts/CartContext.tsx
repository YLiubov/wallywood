import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, Poster } from "../types";

const storageKey = "wallywood-cart";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPoster(value: unknown): value is Poster {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.slug === "string" &&
    (typeof value.description === "string" ||
      value.description === null ||
      value.description === undefined) &&
    (typeof value.image === "string" ||
      value.image === null ||
      value.image === undefined) &&
    typeof value.width === "number" &&
    typeof value.height === "number" &&
    typeof value.price === "number" &&
    typeof value.stock === "number" &&
    (value.genres === undefined || Array.isArray(value.genres))
  );
}

function isCartItem(value: unknown): value is CartItem {
  return (
    isRecord(value) &&
    isPoster(value.poster) &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0
  );
}

function readCart(): CartItem[] {
  const savedCart = localStorage.getItem(storageKey);
  if (!savedCart) return [];

  try {
    const parsed: unknown = JSON.parse(savedCart);
    if (Array.isArray(parsed) && parsed.every(isCartItem)) {
      return parsed;
    }
  } catch (error) {
    console.error("Could not read the saved shopping cart.", error);
  }

  console.error("The saved shopping cart has an invalid format.");
  return [];
}

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (poster: Poster) => void;
  removeItem: (posterId: number) => void;
  changeQuantity: (posterId: number, quantity: number) => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readCart);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  function addItem(poster: Poster) {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.poster.id === poster.id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.poster.id === poster.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { poster, quantity: 1 }];
    });
  }

  function removeItem(posterId: number) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.poster.id !== posterId),
    );
  }

  function changeQuantity(posterId: number, quantity: number) {
    if (!Number.isInteger(quantity)) return;
    if (quantity < 1) {
      removeItem(posterId);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.poster.id === posterId ? { ...item, quantity } : item,
      ),
    );
  }

  const value = {
    items,
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce(
      (sum, item) => sum + item.poster.price * item.quantity,
      0,
    ),
    addItem,
    removeItem,
    changeQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
