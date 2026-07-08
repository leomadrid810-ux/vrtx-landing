"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "@/lib/types";

interface CartContextValue {
  items: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  quickView: Product | null;
  addToCart: (product: Product, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
  setQuickView: (product: Product | null) => void;
  count: number;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const addToCart = useCallback(
    (product: Product, size?: string, color?: string) => {
      const s = size ?? product.sizes[0];
      const c = color ?? product.colors[0];
      setItems((prev) => {
        const existing = prev.find(
          (i) => i.product.id === product.id && i.size === s
        );
        if (existing) {
          return prev.map((i) =>
            i === existing ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return [...prev, { product, size: s, color: c, qty: 1 }];
      });
      setCartOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  }, []);

  const updateQty = useCallback(
    (productId: string, size: string, qty: number) => {
      if (qty < 1) return;
      setItems((prev) =>
        prev.map((i) =>
          i.product.id === productId && i.size === size ? { ...i, qty } : i
        )
      );
    },
    []
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const count = useMemo(() => items.reduce((a, i) => a + i.qty, 0), [items]);
  const total = useMemo(
    () => items.reduce((a, i) => a + i.product.price * i.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      wishlist,
      cartOpen,
      quickView,
      addToCart,
      removeFromCart,
      updateQty,
      toggleWishlist,
      setCartOpen,
      setQuickView,
      count,
      total,
    }),
    [items, wishlist, cartOpen, quickView, addToCart, removeFromCart, updateQty, toggleWishlist, count, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
