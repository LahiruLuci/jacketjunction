"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = { slug: string; name: string; colour: string; size: string; quantity: number; priceLkr: number; image: string };
type CartContextValue = { items: CartItem[]; count: number; subtotal: number; add: (item: CartItem) => void; remove: (slug: string, size: string) => void; setQuantity: (slug: string, size: string, quantity: number) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try { const saved = localStorage.getItem("jacket-junction-cart"); if (saved) setItems(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem("jacket-junction-cart", JSON.stringify(items)); } catch {} }, [items]);
  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.priceLkr * item.quantity, 0),
    add: (item) => setItems((current) => {
      const found = current.find((entry) => entry.slug === item.slug && entry.size === item.size);
      return found ? current.map((entry) => entry === found ? { ...entry, quantity: Math.min(10, entry.quantity + item.quantity) } : entry) : [...current, item];
    }),
    remove: (slug, size) => setItems((current) => current.filter((item) => !(item.slug === slug && item.size === size))),
    setQuantity: (slug, size, quantity) => setItems((current) => current.map((item) => item.slug === slug && item.size === size ? { ...item, quantity: Math.max(1, Math.min(10, quantity)) } : item)),
    clear: () => setItems([]),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
