"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Icon from "@/components/icons";
import { useOrders } from "@/context/OrdersContext";
import { useToast } from "@/context/ToastContext";
import { clearStoredUser, getStoredUser, isAdminUser } from "@/utils/auth";
import {
  formatRupiah,
  formatDate,
  getOrderStatus,
  ORDER_STATUS_KEYS,
  PAYMENT_LABELS,
} from "@/utils/format";
import { products, getCategory } from "@/data/products";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
  { id: "orders", label: "Pesanan", icon: "receipt" },
  { id: "products", label: "Produk", icon: "package" },
];

function StatCard({ icon, label, value, sub, tone }) {
  return (
    <div className="admin-stat">
      <span className={`admin-stat__icon admin-stat__icon--${tone}`}>
        <Icon name={icon} size={22} />
      </span>
      <div className="admin-stat__body">
        <span className="admin-stat__label">{label}</span>
        <strong className="admin-stat__value">{value}</strong>
        {sub && <small className="admin-stat__sub">{sub}</small>}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const { orders, updateOrderStatus, removeOrder, hydrated } = useOrders();
  const { show } = useToast();

  const [tab, setTab] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setUser(getStoredUser());
    setAuthReady(true);
  }, []);

  // Redirect ke halaman login jika belum login
  useEffect(() => {
    if (authReady && !user) router.replace("/login");
  }, [authReady, user, router]);

  const switchTab = (id) => {
    setTab(id);
    setQuery("");
  };

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status !== "cancelled");
    const revenue = active.reduce((s, o) => s + (o.total || 0), 0);
    const pending = orders.filter(
      (o) => (o.status || "processed") === "processed"
    ).length;
    const itemsSold = active.reduce(
      (s, o) => s + (o.items || []).reduce((a, i) => a + i.qty, 0),
      0
    );
    return { total: orders.length, revenue, pending, itemsSold };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customer?.name?.toLowerCase().includes(q) ||
        o.customer?.phone?.toLowerCase().includes(q)
    );
  }, [orders, query]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        getCategory(p.category)?.name.toLowerCase().includes(q)
    );
  }, [query]);

  const handleStatus = (id, status) => {
    updateOrderStatus(id, status);
    show(`Status pesanan diubah menjadi “${getOrderStatus(status).label}”`, "success");
  };

  const handleDelete = (id) => {
    // Konfirmasi dua langkah sebelum benar-benar menghapus
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    removeOrder(id);
    setConfirmDeleteId(null);
    show("Pesanan dihapus dari daftar", "info");
  };

  const handleLogout = () => {
    clearStoredUser();
    router.push("/login");
  };

  if (!authReady || !hydrated) {
    return <div className="container" style={{ paddingBlock: 64 }} />;
  }

  if (!user) {
    return null;
  }

  if (!isAdminUser(user)) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: 64 }}>
          <span className="empty-state__icon">
            <Icon name="shield" size={34} />
          </span>
          <h3 className="empty-state__title">Akses Ditolak</h3>
          <p className="empty-state__desc">
            Halaman ini khusus untuk admin. Masuk dengan akun admin untuk
            memproses pesanan.
          </p>
          <Link href="/login" className="btn btn--primary btn--lg">
            Masuk sebagai Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <span className="admin-sidebar__logo">
            <Icon name="layout-dashboard" size={20} />
          </span>
          <div>
            <strong>Nexezy Admin</strong>
            <small>Manajemen Toko</small>
          </div>
        </div>

        <nav className="admin-nav" aria-label="Navigasi admin">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`admin-nav__item ${
                tab === t.id ? "admin-nav__item--active" : ""
              }`}
              onClick={() => switchTab(t.id)}
            >
              <Icon name={t.icon} size={18} />
              {t.label}
              {t.id === "orders" && orders.length > 0 && (
                <span className="admin-nav__badge">{orders.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__foot">
          <Link href="/" className="admin-sidebar__link">
            <Icon name="home" size={17} />
            Lihat Toko
          </Link>
          <button className="admin-sidebar__link" onClick={handleLogout}>
            <Icon name="logout" size={17} />
            Keluar
          </button>
          <div className="admin-sidebar__user">
            <span className="admin-sidebar__avatar">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </span>
          </div>
        </div>
      </aside>

      {/* ── Konten ── */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">
              {TABS.find((t) => t.id === tab)?.label}
            </h1>
            <p className="admin-topbar__sub">
              {tab === "dashboard" &&
                "Ringkasan aktivitas toko & pesanan terbaru"}
              {tab === "orders" && "Proses & kelola semua pesanan masuk"}
              {tab === "products" && "Daftar produk yang dijual di toko"}
            </p>
          </div>
          {tab !== "dashboard" && (
            <div className="admin-search">
              <Icon name="search" size={16} />
              <input
                type="text"
                placeholder={
                  tab === "orders"
                    ? "Cari nomor pesanan, nama, atau HP…"
                    : "Cari nama produk atau kategori…"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          )}
        </header>

        {/* ── Dashboard ── */}
        {tab === "dashboard" && (
          <>
            <div className="admin-stats">
              <StatCard
                icon="receipt"
                label="Total Pesanan"
                value={stats.total}
                sub="Semua pesanan masuk"
                tone="blue"
              />
              <StatCard
                icon="wallet"
                label="Total Pendapatan"
                value={formatRupiah(stats.revenue)}
                sub="Belum termasuk dibatalkan"
                tone="green"
              />
              <StatCard
                icon="clock"
                label="Menunggu Diproses"
                value={stats.pending}
                sub="Perlu tindakan admin"
                tone="amber"
              />
              <StatCard
                icon="box"
                label="Produk Terjual"
                value={stats.itemsSold}
                sub="Total item terjual"
                tone="violet"
              />
            </div>

            <section className="admin-section">
              <div className="admin-section__head">
                <h2 className="admin-section__title">Pesanan Terbaru</h2>
                <button
                  className="admin-section__link"
                  onClick={() => switchTab("orders")}
                >
                  Lihat Semua
                  <Icon name="arrow-right" size={15} />
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="admin-empty">
                  <Icon name="receipt" size={30} />
                  <p>Belum ada pesanan masuk.</p>
                  <small>
                    Pesanan akan muncul di sini setelah pelanggan berhasil
                    checkout.
                  </small>
                </div>
              ) : (
                <div className="admin-recent">
                  {orders.slice(0, 5).map((order) => {
                    const status = getOrderStatus(order.status);
                    return (
                      <div key={order.id} className="admin-recent__row">
                        <div className="admin-recent__info">
                          <strong>{order.id}</strong>
                          <span>
                            {order.customer?.name || "Tanpa nama"} ·{" "}
                            {formatDate(order.date)}
                          </span>
                        </div>
                        <span
                          className={`admin-status admin-status--${status.color}`}
                        >
                          {status.label}
                        </span>
                        <strong className="admin-recent__total">
                          {formatRupiah(order.total || 0)}
                        </strong>
                        <button
                          className="admin-recent__go"
                          onClick={() => {
                            switchTab("orders");
                            setExpandedId(order.id);
                          }}
                          aria-label={`Buka pesanan ${order.id}`}
                        >
                          <Icon name="chevron-right" size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {/* ── Pesanan ── */}
        {tab === "orders" && (
          <section className="admin-section">
            {filteredOrders.length === 0 ? (
              <div className="admin-empty">
                <Icon name="receipt" size={30} />
                <p>
                  {orders.length === 0
                    ? "Belum ada pesanan masuk."
                    : "Tidak ada pesanan yang cocok dengan pencarian."}
                </p>
                <small>
                  Setelah pelanggan checkout, pesanan otomatis masuk ke sini.
                </small>
              </div>
            ) : (
              <div className="admin-orders">
                {filteredOrders.map((order) => {
                  const status = getOrderStatus(order.status);
                  const isOpen = expandedId === order.id;
                  const items = order.items || [];
                  return (
                    <article
                      key={order.id}
                      className={`admin-order ${
                        isOpen ? "admin-order--open" : ""
                      }`}
                    >
                      <div className="admin-order__main">
                        <div className="admin-order__head">
                          <span className="admin-order__id">{order.id}</span>
                          <span
                            className={`admin-status admin-status--${status.color}`}
                          >
                            {status.label}
                          </span>
                        </div>
                        <div className="admin-order__meta">
                          <span>
                            <Icon name="user" size={14} />
                            {order.customer?.name || "-"}
                          </span>
                          <span>
                            <Icon name="phone" size={14} />
                            {order.customer?.phone || "-"}
                          </span>
                          <span>
                            <Icon name="clock" size={14} />
                            {formatDate(order.date)}
                          </span>
                          <span>
                            <Icon name="credit-card" size={14} />
                            {PAYMENT_LABELS[order.payment] || order.payment}
                          </span>
                        </div>

                        <div className="admin-order__items">
                          {items.slice(0, 3).map((item) => (
                            <span key={item.id} className="admin-order__item">
                              <span className="admin-order__thumb">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  sizes="40px"
                                />
                              </span>
                              <span className="admin-order__item-info">
                                <strong>{item.name}</strong>
                                <small>
                                  {item.qty} × {formatRupiah(item.price)}
                                </small>
                              </span>
                            </span>
                          ))}
                          {items.length > 3 && (
                            <span className="admin-order__more">
                              +{items.length - 3} item lainnya
                            </span>
                          )}
                        </div>

                        {isOpen && (
                          <div className="admin-order__detail">
                            <div className="admin-order__detail-col">
                              <h4>
                                <Icon name="map-pin" size={15} /> Alamat
                                Pengiriman
                              </h4>
                              <p>
                                {order.customer?.address}, {order.customer?.city},{" "}
                                {order.customer?.postalCode}
                              </p>
                              {order.customer?.note && (
                                <p className="admin-order__note">
                                  <em>Catatan: {order.customer.note}</em>
                                </p>
                              )}
                            </div>
                            <div className="admin-order__detail-col">
                              <h4>
                                <Icon name="box" size={15} /> Semua Item
                              </h4>
                              {items.map((item) => (
                                <div
                                  key={item.id}
                                  className="admin-order__detail-item"
                                >
                                  <span>{item.name}</span>
                                  <span>
                                    {item.qty} × {formatRupiah(item.price)} ={" "}
                                    <strong>
                                      {formatRupiah(item.price * item.qty)}
                                    </strong>
                                  </span>
                                </div>
                              ))}
                              <div className="admin-order__detail-total">
                                <span>Subtotal</span>
                                <strong>{formatRupiah(order.subtotal || 0)}</strong>
                              </div>
                              <div className="admin-order__detail-total">
                                <span>Ongkir</span>
                                {order.shipping === 0 ? (
                                  <strong className="admin-order__free">
                                    GRATIS 🎉
                                  </strong>
                                ) : (
                                  <strong>{formatRupiah(order.shipping)}</strong>
                                )}
                              </div>
                              <div className="admin-order__detail-total admin-order__detail-total--grand">
                                <span>Total</span>
                                <strong>{formatRupiah(order.total || 0)}</strong>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="admin-order__side">
                        <div className="admin-order__total">
                          <small>Total Pesanan</small>
                          <strong>{formatRupiah(order.total || 0)}</strong>
                        </div>

                        <div className="admin-order__controls">
                          <label className="admin-order__control">
                            <span>Ubah Status</span>
                            <select
                              className="select"
                              value={order.status || "processed"}
                              onChange={(e) =>
                                handleStatus(order.id, e.target.value)
                              }
                            >
                              {ORDER_STATUS_KEYS.map((k) => (
                                <option key={k} value={k}>
                                  {getOrderStatus(k).label}
                                </option>
                              ))}
                            </select>
                          </label>

                          <button
                            className="admin-order__btn"
                            onClick={() =>
                              setExpandedId(isOpen ? null : order.id)
                            }
                          >
                            <Icon
                              name={isOpen ? "eye-off" : "eye"}
                              size={15}
                            />
                            {isOpen ? "Tutup Detail" : "Detail"}
                          </button>
                          <button
                            className={`admin-order__btn admin-order__btn--danger ${
                              confirmDeleteId === order.id
                                ? "admin-order__btn--confirming"
                                : ""
                            }`}
                            onClick={() => handleDelete(order.id)}
                          >
                            <Icon name="trash" size={15} />
                            {confirmDeleteId === order.id
                              ? "Yakin Hapus?"
                              : "Hapus"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ── Produk ── */}
        {tab === "products" && (
          <section className="admin-section">
            <div className="admin-products">
              {filteredProducts.map((p) => {
                const cat = getCategory(p.category);
                return (
                  <div key={p.id} className="admin-product">
                    <span className="admin-product__thumb">
                      <Image src={p.image} alt={p.name} fill sizes="56px" />
                    </span>
                    <div className="admin-product__info">
                      <Link
                        href={`/product/${p.id}`}
                        className="admin-product__name"
                      >
                        {p.name}
                      </Link>
                      <span className="admin-product__cat">
                        {cat?.name}
                        {p.isBestSeller && (
                          <span className="badge badge--amber">LARIS</span>
                        )}
                        {p.isNew && (
                          <span className="badge badge--success">BARU</span>
                        )}
                      </span>
                    </div>
                    <div className="admin-product__cell">
                      <small>Harga</small>
                      <strong>{formatRupiah(p.price)}</strong>
                    </div>
                    <div className="admin-product__cell">
                      <small>Stok</small>
                      <strong
                        className={
                          p.stock <= 5 ? "admin-product__low" : undefined
                        }
                      >
                        {p.stock}
                      </strong>
                    </div>
                    <div className="admin-product__cell">
                      <small>Terjual</small>
                      <strong>{p.sold}</strong>
                    </div>
                    <Link
                      href={`/product/${p.id}`}
                      className="admin-product__view"
                      aria-label={`Lihat ${p.name}`}
                    >
                      <Icon name="chevron-right" size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
