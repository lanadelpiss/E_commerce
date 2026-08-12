"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/Button";
import Icon from "@/components/icons";
import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/utils/format";

const PAYMENT_LABELS = {
  transfer: "Transfer Bank",
  ewallet: "E-Wallet",
  cod: "COD (Bayar di Tempat)",
};

export default function SuccessPage() {
  const router = useRouter();
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("nexezy-last-order");
      if (raw) {
        setOrder(JSON.parse(raw));
        window.localStorage.removeItem("nexezy-last-order");
      } else {
        router.replace("/");
      }
    } catch {
      router.replace("/");
    }
    // Bersihkan keranjang setelah checkout sukses
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!order) return null;

  const totalQty = (order.items || []).reduce((a, i) => a + i.qty, 0);

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" strokeDasharray="24" strokeDashoffset="24" />
          </svg>
        </div>

        <h1 className="success-card__title">Pesanan Berhasil! 🎉</h1>
        <p className="success-card__desc">
          Terima kasih sudah berbelanja di Nexezy. Pesananmu sedang kami
          proses dan akan segera dikirim.
        </p>

        <div className="success-status">
          <span className="success-status__dot" />
          Pembayaran Diterima — Menunggu Pengiriman
        </div>

        {/* Ringkasan pesanan */}
        <div className="success-order">
          <div className="success-order__row">
            <span>Nomor Pesanan</span>
            <strong>{order.id}</strong>
          </div>
          <div className="success-order__row">
            <span>Tanggal</span>
            <strong>
              {new Date(order.date).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </strong>
          </div>
          <div className="success-order__row">
            <span>Pembayaran</span>
            <strong>{PAYMENT_LABELS[order.payment] || order.payment}</strong>
          </div>
        </div>

        {/* Daftar item yang dibeli */}
        {order.items?.length > 0 && (
          <div className="success-block">
            <h3 className="success-block__title">
              Item yang Dibeli
              <span>({totalQty} produk)</span>
            </h3>
            <div className="success-items">
              {order.items.map((item) => (
                <div key={item.id} className="success-item">
                  <span className="success-item__img">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                    />
                  </span>
                  <span className="success-item__info">
                    <strong className="success-item__name">{item.name}</strong>
                    <small className="success-item__qty">
                      {item.qty} x {formatRupiah(item.price)}
                    </small>
                  </span>
                  <span className="success-item__price">
                    {formatRupiah(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alamat pengiriman */}
        {order.customer && (
          <div className="success-block">
            <h3 className="success-block__title">Alamat Pengiriman</h3>
            <div className="success-address">
              <div className="success-address__row">
                <span>{order.customer.name}</span>
                <span>{order.customer.phone}</span>
              </div>
              <p>
                {order.customer.address},{" "}
                {order.customer.city}, {order.customer.postalCode}
              </p>
            </div>
          </div>
        )}

        {/* Total */}
        <div className="success-total">
          <div className="success-total__row">
            <span>Subtotal</span>
            <strong>{formatRupiah(order.subtotal || 0)}</strong>
          </div>
          <div className="success-total__row">
            <span>Ongkos Kirim</span>
            {order.shipping === 0 ? (
              <span className="success-total__free">GRATIS 🎉</span>
            ) : (
              <strong>{formatRupiah(order.shipping)}</strong>
            )}
          </div>
          <div className="success-total__grand">
            <span>Total Pembayaran</span>
            <strong>{formatRupiah(order.total)}</strong>
          </div>
        </div>

        <div className="success-card__actions">
          <Button href="/" variant="outline">
            Kembali ke Home
          </Button>
          <Button href="/products">
            Lanjut Belanja
            <Icon name="arrow-right" size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
