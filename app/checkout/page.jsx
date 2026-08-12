"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Icon from "@/components/icons";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { useToast } from "@/context/ToastContext";
import { getProduct } from "@/data/products";
import {
  formatRupiah,
  getShippingCost,
  generateOrderId,
} from "@/utils/format";

const PAYMENT_METHODS = [
  {
    id: "transfer",
    label: "Transfer Bank",
    desc: "BCA, Mandiri, BRI",
    icon: "credit-card",
  },
  {
    id: "ewallet",
    label: "E-Wallet",
    desc: "GoPay, OVO, DANA, ShopeePay",
    icon: "wallet",
  },
  {
    id: "cod",
    label: "COD (Bayar di Tempat)",
    desc: "Bayar tunai saat barang tiba",
    icon: "cash",
  },
];

const initialForm = {
  name: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  note: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, hydrated } = useCart();
  const { addOrder } = useOrders();
  const { show } = useToast();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = "Nama minimal 3 karakter";
    if (!/^(^\+62|62|08|8)(\d{3,4}-?){2}\d{3,4}$/.test(form.phone.trim().replace(/[\s-]/g, "")))
      next.phone = "Nomor HP tidak valid (contoh: 081234567890)";
    if (form.address.trim().length < 10)
      next.address = "Alamat minimal 10 karakter";
    if (!form.city.trim()) next.city = "Kota wajib diisi";
    if (!/^\d{5}$/.test(form.postalCode.trim()))
      next.postalCode = "Kode pos harus 5 digit angka";
    if (!payment) next.payment = "Pilih metode pembayaran";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      show("Mohon lengkapi form dengan benar", "error");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
    // Simulasi proses pembayaran
    setTimeout(() => {
      const order = {
        id: generateOrderId(),
        date: new Date().toISOString(),
        status: "processed",
        customer: { ...form },
        payment,
        items: cartProducts.map(({ item, product }) => ({
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          qty: item.qty,
        })),
        subtotal,
        shipping,
        total,
      };
      // Simpan ke riwayat pembelian (hasil pembelian)
      addOrder(order);
      try {
        window.localStorage.setItem("nexezy-last-order", JSON.stringify(order));
      } catch {
        /* abaikan */
      }
      clearCart();
      router.push("/success");
    }, 1600);
  };

  if (!hydrated) {
    return <div className="container" style={{ paddingBlock: 64 }} />;
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: 64 }}>
          <span className="empty-state__icon">
            <Icon name="bag" size={34} />
          </span>
          <h3 className="empty-state__title">Keranjang kosong</h3>
          <p className="empty-state__desc">
            Kamu belum punya produk untuk di-checkout. Tambahkan dulu ya!
          </p>
          <Button href="/products" size="lg">
            Mulai Belanja
          </Button>
        </div>
      </div>
    );
  }

  const paymentMethod = PAYMENT_METHODS.find((m) => m.id === payment);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <Link href="/cart">Keranjang</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Checkout</span>
          </nav>
          <h1 className="page-header__title">Checkout</h1>
          <p className="page-header__sub">
            Lengkapi informasi pengiriman dan pilih metode pembayaran
          </p>
        </div>
      </div>

      <form className="container checkout-layout" onSubmit={handleSubmit} noValidate>
        <div className="checkout-form">
          {/* 1. Informasi Pengiriman */}
          <section className="checkout-section">
            <div className="checkout-section__head">
              <span className="checkout-section__num">1</span>
              <h2 className="checkout-section__title">Informasi Pengiriman</h2>
            </div>
            <div className="checkout-form-grid">
              <div className={`field ${errors.name ? "field--error" : ""}`}>
                <label className="field__label" htmlFor="co-name">
                  Nama Lengkap <span>*</span>
                </label>
                <input
                  id="co-name"
                  className="input"
                  placeholder="cth: Budi Santoso"
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                />
                {errors.name && <span className="field__error"><Icon name="alert" size={13} />{errors.name}</span>}
              </div>
              <div className={`field ${errors.phone ? "field--error" : ""}`}>
                <label className="field__label" htmlFor="co-phone">
                  Nomor HP <span>*</span>
                </label>
                <input
                  id="co-phone"
                  className="input"
                  type="tel"
                  placeholder="cth: 081234567890"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                />
                {errors.phone && <span className="field__error"><Icon name="alert" size={13} />{errors.phone}</span>}
              </div>
              <div className={`field span-2 ${errors.address ? "field--error" : ""}`}>
                <label className="field__label" htmlFor="co-address">
                  Alamat Lengkap <span>*</span>
                </label>
                <textarea
                  id="co-address"
                  className="textarea"
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan"
                  value={form.address}
                  onChange={(e) => setField("address", e.target.value)}
                />
                {errors.address && <span className="field__error"><Icon name="alert" size={13} />{errors.address}</span>}
              </div>
              <div className={`field ${errors.city ? "field--error" : ""}`}>
                <label className="field__label" htmlFor="co-city">
                  Kota/Kabupaten <span>*</span>
                </label>
                <input
                  id="co-city"
                  className="input"
                  placeholder="cth: Jakarta Selatan"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                />
                {errors.city && <span className="field__error"><Icon name="alert" size={13} />{errors.city}</span>}
              </div>
              <div className={`field ${errors.postalCode ? "field--error" : ""}`}>
                <label className="field__label" htmlFor="co-postal">
                  Kode Pos <span>*</span>
                </label>
                <input
                  id="co-postal"
                  className="input"
                  inputMode="numeric"
                  placeholder="cth: 12345"
                  maxLength={5}
                  value={form.postalCode}
                  onChange={(e) =>
                    setField("postalCode", e.target.value.replace(/\D/g, ""))
                  }
                />
                {errors.postalCode && <span className="field__error"><Icon name="alert" size={13} />{errors.postalCode}</span>}
              </div>
              <div className="field span-2">
                <label className="field__label" htmlFor="co-note">
                  Catatan untuk Penjual
                </label>
                <input
                  id="co-note"
                  className="input"
                  placeholder="Opsional — misal: warna lain, jam pengiriman"
                  value={form.note}
                  onChange={(e) => setField("note", e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* 2. Metode Pembayaran */}
          <section className="checkout-section">
            <div className="checkout-section__head">
              <span className="checkout-section__num">2</span>
              <h2 className="checkout-section__title">Metode Pembayaran</h2>
            </div>
            <div className="payment-methods">
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m.id}
                  className={`payment-option ${
                    payment === m.id ? "payment-option--active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.id}
                    checked={payment === m.id}
                    onChange={() => {
                      setPayment(m.id);
                      setErrors((e) => ({ ...e, payment: undefined }));
                    }}
                  />
                  <span className="payment-option__icon">
                    <Icon name={m.icon} size={20} />
                  </span>
                  <span className="payment-option__info">
                    <strong>{m.label}</strong>
                    <small>{m.desc}</small>
                  </span>
                  <span className="payment-option__check">
                    <Icon name="check-circle" size={22} />
                  </span>
                </label>
              ))}
              {errors.payment && (
                <span className="field__error">
                  <Icon name="alert" size={13} />
                  {errors.payment}
                </span>
              )}
            </div>
          </section>
        </div>

        {/* Ringkasan */}
        <aside className="summary-card">
          <h2 className="summary-card__title">Ringkasan Pesanan</h2>
          <div className="checkout-summary-items">
            {cartProducts.map(({ item, product }) => (
              <div key={item.id} className="co-item">
                <span className="co-item__img">
                  <Image src={product.image} alt={product.name} fill sizes="52px" />
                </span>
                <span className="co-item__info">
                  <span className="co-item__name">{product.name}</span>
                  <span className="co-item__qty">x{item.qty}</span>
                </span>
                <span className="co-item__price">
                  {formatRupiah(product.price * item.qty)}
                </span>
              </div>
            ))}
          </div>
          <hr className="summary-divider" />
          <div className="summary-row">
            <span>Subtotal</span>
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
            <span>Total Pembayaran</span>
            <strong>{formatRupiah(total)}</strong>
          </div>
          <Button type="submit" size="lg" loading={submitting}>
            {paymentMethod ? (
              <>
                Bayar dengan {paymentMethod.label}
              </>
            ) : (
              "Buat Pesanan"
            )}
            <Icon name="arrow-right" size={18} />
          </Button>
          <p className="summary-note">
            <Icon name="shield" size={14} />
            Ini simulasi checkout — tidak ada pembayaran sungguhan
          </p>
        </aside>
      </form>
    </>
  );
}
