"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useToast } from "./ToastContext";
import { useRouter } from "next/navigation";

const CartContext = createContext(null);

const STORAGE_KEY = "nexezy-cart";

function readCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { show } = useToast();
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Muat cart dari localStorage setelah mount (hindari hydration mismatch)
  useEffect(() => {
    setItems(readCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* abaikan quota error */
      }
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (id, qty = 1, productName = "Produk") => {
      let added = 0;
      setItems((prev) => {
        const existing = prev.find((i) => i.id === id);
        if (existing) {
          added = existing.qty;
          return prev.map((i) =>
            i.id === id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i
          );
        }
        added = qty;
        return [...prev, { id, qty }];
      });
      show(`${productName} ditambahkan ke keranjang`, "success", {
        label: "Lihat",
        onClick: () => router.push("/cart"),
      });
    },
    [show, router]
  );

  const updateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 99) } : i))
    );
  }, []);

  const removeItem = useCallback(
    (id, productName = "Produk") => {
      setItems((prev) => prev.filter((i) => i.id !== id));
      show(`${productName} dihapus dari keranjang`, "info");
    },
    [show]
  );

  const clearCart = useCallback(() => setItems([]), []);

  const count = useMemo(
    () => items.reduce((total, i) => total + i.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, addItem, updateQty, removeItem, clearCart, count, hydrated }),
    [items, addItem, updateQty, removeItem, clearCart, count, hydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}
