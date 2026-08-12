"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/icons";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { useToast } from "@/context/ToastContext";
import { formatRupiah, getOrderStatus } from "@/utils/format";

const PAYMENT_LABELS = {
  transfer: "Transfer Bank",
  ewallet: "E-Wallet",
  cod: "COD (Bayar di Tempat)",
};

function OrderCard({ order }) {
  const { addItem } = useCart();
  const { removeOrder } = useOrders();
  const { show } = useToast();
  const [open, setOpen] = useState(false);

  const totalQty = (order.items || []).reduce((a, i) => a + i.qty, 0);
  const status = getOrderStatus(order.status);
  const dateLabel = new Date(order.date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleBuyAgain = () => {
    (order.items || []).forEach((item) =>
      addItem(item.id, item.qty, item.name)
    );
  };

  const handleRemove = () => {
    removeOrder(order.id);
    show("Pesanan dihapus dari riwayat", "info");
  };

  return (
    <article className="order-card">
      <header className="order-card__head">
        <div className="order-card__id-group">
          <span className="order-card__id">{order.id}</span>
          <span className={`order-card__status order-card__status--${status.color}`}>
            <span className="order-card__status-dot" />
            {status.label}
          </span>
        </div>
        <div className="order-card__meta">
          <span className="order-card__date">{dateLabel}</span>
          <span className="order-card__qty">
            <Icon name="box" size={14} />
            {totalQty} produk
          </span>
        </div>
      </header>

      <div className="order-card__items">
        {(order.items || []).map((item) => (
          <div key={item.id} className="order-item">
            <span className="order-item__img">
              <Image src={item.image} alt={item.name} fill sizes="56px" />
            </span>
            <span className="order-item__info">
              <strong className="order-item__name">{item.name}</strong>
              <small className="order-item__qty">
                {item.qty} x {formatRupiah(item.price)}
              </small>
            </span>
            <span className="order-item__price">
              {formatRupiah(item.price * item.qty)}
            </span>
          </div>
        ))}
      </div>

      <div className="order-card__foot">
        <button
          className="order-card__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <Icon name={open ? "chevron-down" : "chevron-right"} size={16} />
          {open ? "Sembunyikan detail" : "Lihat detail pengiriman"}
        </button>

        {open && (
          <div className="order-card__details">
            <div className="order-card__detail-row">
              <span>
                <Icon name="credit-card" size={15} />
                Pembayaran
              </span>
              <strong>{PAYMENT_LABELS[order.payment] || order.payment}</strong>
            </div>
            {order.customer && (
              <div className="order-card__detail-row order-card__detail-row--address">
                <span>
                  <Icon name="map-pin" size={15} />
                  Alamat
                </span>
                <strong>
                  {order.customer.name} · {order.customer.phone}
                  <small>
                    {order.customer.address}, {order.customer.city},{" "}
                    {order.customer.postalCode}
                  </small>
                </strong>
              </div>
            )}
          </div>
        )}

        <div className="order-card__summary">
          <div className="order-card__summary-row">
            <span>Subtotal</span>
            <strong>{formatRupiah(order.subtotal || 0)}</strong>
          </div>
          <div className="order-card__summary-row">
            <span>Ongkos Kirim</span>
            {order.shipping === 0 ? (
              <strong className="order-card__free">GRATIS 🎉</strong>
            ) : (
              <strong>{formatRupiah(order.shipping)}</strong>
            )}
          </div>
          <div className="order-card__summary-row order-card__summary-row--total">
            <span>Total Pembayaran</span>
            <strong>{formatRupiah(order.total || 0)}</strong>
          </div>
        </div>

        <div className="order-card__actions">
          <button className="order-card__remove" onClick={handleRemove}>
            <Icon name="trash" size={15} />
            Hapus
          </button>
          <Button size="sm" variant="outline" onClick={handleBuyAgain}>
            <Icon name="bag" size={16} />
            Beli Lagi
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function PurchasesPage() {
  const { orders, hydrated } = useOrders();

  if (!hydrated) {
    return <div className="container" style={{ paddingBlock: 64 }} />;
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Hasil Pembelian</span>
          </nav>
          <h1 className="page-header__title">
            Hasil Pembelian{" "}
            <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text-muted)" }}>
              ({orders.length} pesanan)
            </span>
          </h1>
          <p className="page-header__sub">
            Semua pesanan yang sudah berhasil kamu buat tersimpan di sini
          </p>
        </div>
      </div>

      <div className="container purchases-layout">
        {orders.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state__icon">
              <Icon name="receipt" size={34} />
            </span>
            <h3 className="empty-state__title">Belum ada pembelian</h3>
            <p className="empty-state__desc">
              Setelah kamu berhasil membuat pesanan, riwayat pembelianmu akan
              otomatis tersimpan dan muncul di halaman ini.
            </p>
            <Button href="/products" size="lg">
              Mulai Belanja
              <Icon name="arrow-right" size={18} />
            </Button>
          </div>
        ) : (
          <div className="purchases-list">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
