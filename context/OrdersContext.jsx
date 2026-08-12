"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const OrdersContext = createContext(null);

const STORAGE_KEY = "nexezy-orders";

function readOrders() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Muat riwayat pembelian dari localStorage setelah mount
  useEffect(() => {
    setOrders(readOrders());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      } catch {
        /* abaikan quota error */
      }
    }
  }, [orders, hydrated]);

  /** Tambahkan pesanan baru ke awal riwayat */
  const addOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  /** Hapus satu pesanan dari riwayat */
  const removeOrder = useCallback((id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  /** Ubah status pesanan (dipakai halaman admin) */
  const updateOrderStatus = useCallback((id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  }, []);

  const value = useMemo(
    () => ({
      orders,
      addOrder,
      removeOrder,
      updateOrderStatus,
      count: orders.length,
      hydrated,
    }),
    [orders, addOrder, removeOrder, updateOrderStatus, hydrated]
  );

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders harus dipakai di dalam OrdersProvider");
  return ctx;
}
