"use client";

import Link from "next/link";
import Icon from "@/components/icons";
import Button from "@/components/Button";
import CartItem from "@/components/CartItem";
import { useCart } from "@/context/CartContext";
import { getProduct } from "@/data/products";
import {
  formatRupiah,
  getShippingCost,
  FREE_SHIPPING_THRESHOLD,
} from "@/utils/format";
import { useMemo } from "react";

export default function CartPage() {
  const { items, clearCart, hydrated } = useCart();

  const cartProducts = useMemo(
    () =>
      items
        .map((item) => ({ item, product: getProduct(item.id) }))
        .filter(({ product }) => product),
    [items]
  );

  const subtotal = cartProducts.reduce(
    (sum, { item, product }) => sum + product.price * item.qty,
    0
  );
  const shipping = getShippingCost(subtotal);
  const total = subtotal + shipping;

  if (!hydrated) {
    return <div className="container" style={{ paddingBlock: 64 }} />;
  }

  if (items.length === 0) {
    return (
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Keranjang</span>
          </nav>
          <h1 className="page-header__title">Keranjang Belanja</h1>
        </div>
        <div className="container">
          <div className="empty-state" style={{ marginBlock: 64 }}>
            <span className="empty-state__icon">
              <Icon name="bag" size={34} />
            </span>
            <h3 className="empty-state__title">Keranjang masih kosong</h3>
            <p className="empty-state__desc">
              Yuk mulai belanja! Temukan produk favoritmu dan tambahkan ke
              keranjang.
            </p>
            <Button href="/products" size="lg">
              Mulai Belanja
              <Icon name="arrow-right" size={18} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Keranjang</span>
          </nav>
          <h1 className="page-header__title">
            Keranjang Belanja{" "}
            <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text-muted)" }}>
              ({items.reduce((a, i) => a + i.qty, 0)} item)
            </span>
          </h1>
        </div>
      </div>

      <div className="container cart-layout">
        <div>
          <div className="shipping-progress">
            {remaining > 0 ? (
              <p className="shipping-progress__text">
                🚚 Tambah belanja{" "}
                <strong>{formatRupiah(remaining)}</strong> lagi untuk
                <strong> GRATIS ONGKIR!</strong>
              </p>
            ) : (
              <p className="shipping-progress__text">
                🎉 Selamat! Kamu mendapat <strong>GRATIS ONGKIR</strong> untuk
                pesanan ini.
              </p>
            )}
            <div className="shipping-progress__bar">
              <div
                className="shipping-progress__fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="cart-items">
            {cartProducts.map(({ item, product }) => (
              <CartItem key={item.id} item={item} product={product} />
            ))}
          </div>

          <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="/products" variant="outline">
              <Icon name="arrow-right" size={16} style={{ transform: "rotate(180deg)" }} />
              Lanjut Belanja
            </Button>
            <Button variant="ghost" onClick={clearCart}>
              <Icon name="trash" size={16} />
              Kosongkan Keranjang
            </Button>
          </div>
        </div>

        <aside className="summary-card">
          <h2 className="summary-card__title">Ringkasan Belanja</h2>
          <div className="summary-row">
            <span>Subtotal ({items.reduce((a, i) => a + i.qty, 0)} item)</span>
            <strong>{formatRupiah(subtotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Ongkos Kirim</span>
            {shipping === 0 ? (
              <span className="summary-row--free">GRATIS 🎉</span>
            ) : (
              <strong>{formatRupiah(shipping)}</strong>
            )}
          </div>
          <hr className="summary-divider" />
          <div className="summary-total">
            <span>Total</span>
            <strong>{formatRupiah(total)}</strong>
          </div>
          <div className="summary-actions">
            <Button href="/checkout" size="lg">
              Lanjut ke Checkout
              <Icon name="arrow-right" size={18} />
            </Button>
            <p className="summary-note">
              <Icon name="shield" size={14} />
              Pembayaran aman & terenkripsi
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
