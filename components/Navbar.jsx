"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { products, getCategory } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrdersContext";
import { clearStoredUser, getStoredUser, isAdminUser } from "@/utils/auth";
import Icon from "./icons";
import Logo from "./Logo";
import StarRating from "./StarRating";
import { formatRupiah } from "@/utils/format";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/products", label: "Produk" },
  { href: "/categories", label: "Kategori" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count: cartCount } = useCart();
  const { count: ordersCount } = useOrders();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Efek scroll navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Baca user + dengarkan perubahan auth
  useEffect(() => {
    setUser(getStoredUser());
    const onAuth = () => setUser(getStoredUser());
    window.addEventListener("nexezy-auth-change", onAuth);
    return () => window.removeEventListener("nexezy-auth-change", onAuth);
  }, []);

  // Tutup menu saat pindah halaman
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
    setQuery("");
  }, [pathname]);

  // Tutup panel saat klik di luar
  useEffect(() => {
    const onClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          getCategory(p.category)?.name.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setQuery("");
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const handleLogout = () => {
    clearStoredUser();
    setUserMenuOpen(false);
    router.push("/");
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="container navbar__inner">
          <Logo />

          {/* Nav desktop */}
          <nav className="navbar__links" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  pathname === link.href ? "nav-link--active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Aksi */}
          <div className="navbar__actions">
            <div className="navbar__search" ref={searchRef}>
              <button
                className={`icon-btn ${searchOpen ? "icon-btn--active" : ""}`}
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Cari produk"
                aria-expanded={searchOpen}
              >
                <Icon name={searchOpen ? "close" : "search"} size={20} />
              </button>

              {searchOpen && (
                <div className="search-panel">
                  <form className="search-panel__form" onSubmit={submitSearch}>
                    <Icon name="search" size={18} />
                    <input
                      autoFocus
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Cari produk, kategori…"
                      aria-label="Kata kunci pencarian"
                    />
                    <button type="submit" className="btn btn--primary btn--sm">
                      Cari
                    </button>
                  </form>

                  {query.trim() && (
                    <div className="search-panel__results">
                      {results.length > 0 ? (
                        results.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.id}`}
                            className="search-result"
                            onClick={() => setSearchOpen(false)}
                          >
                            <img src={p.image} alt={p.name} width={44} height={44} />
                            <span className="search-result__info">
                              <span className="search-result__name">{p.name}</span>
                              <span className="search-result__cat">
                                {getCategory(p.category)?.name}
                              </span>
                            </span>
                            <span className="search-result__price">
                              {formatRupiah(p.price)}
                            </span>
                          </Link>
                        ))
                      ) : (
                        <p className="search-panel__empty">
                          Tidak ada produk untuk “{query}”
                        </p>
                      )}
                    </div>
                  )}

                  {!query.trim() && (
                    <div className="search-panel__popular">
                      <span className="search-panel__label">Pencarian populer</span>
                      <div className="search-panel__chips">
                        {["sneakers", "hoodie", "headphone", "smartwatch"].map(
                          (s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => {
                                setQuery(s);
                                router.push(
                                  `/products?search=${encodeURIComponent(s)}`
                                );
                                setSearchOpen(false);
                              }}
                            >
                              {s}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/purchases"
              className="icon-btn"
              aria-label={`Hasil pembelian, ${ordersCount} pesanan`}
              title="Hasil Pembelian"
            >
              <Icon name="receipt" size={20} />
              {ordersCount > 0 && (
                <span className="icon-btn__badge">{ordersCount}</span>
              )}
            </Link>

            <Link
              href="/cart"
              className="icon-btn"
              aria-label={`Keranjang, ${cartCount} item`}
            >
              <Icon name="bag" size={20} />
              {cartCount > 0 && (
                <span className="icon-btn__badge">{cartCount}</span>
              )}
            </Link>

            {user ? (
              <div className="navbar__user" ref={userMenuRef}>
                <button
                  className="user-chip"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  aria-expanded={userMenuOpen}
                >
                  <span className="user-chip__avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="user-chip__name">{user.name.split(" ")[0]}</span>
                  <Icon name="chevron-down" size={14} />
                </button>
                {userMenuOpen && (
                  <div className="user-menu">
                    <div className="user-menu__header">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </div>
                    {isAdminUser(user) && (
                      <Link
                        href="/admin"
                        className="user-menu__item user-menu__item--admin"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Icon name="layout-dashboard" size={16} />
                        Dashboard Admin
                      </Link>
                    )}
                    <button
                      className="user-menu__item"
                      onClick={handleLogout}
                    >
                      <Icon name="logout" size={16} />
                      Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="btn btn--primary btn--sm navbar__login">
                Masuk
              </Link>
            )}

            <button
              className="icon-btn navbar__hamburger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div className={`mobile-menu ${mobileOpen ? "mobile-menu--open" : ""}`}>
        <div className="container">
          <form
            className="mobile-menu__search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(
                query.trim()
                  ? `/products?search=${encodeURIComponent(query.trim())}`
                  : "/products"
              );
              setMobileOpen(false);
            }}
          >
            <Icon name="search" size={18} />
            <input
              type="text"
              placeholder="Cari produk…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`mobile-menu__link ${
                pathname === link.href ? "mobile-menu__link--active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="mobile-menu__footer">
            {user ? (
              <button className="btn btn--outline btn--full" onClick={handleLogout}>
                <Icon name="logout" size={16} /> Keluar ({user.name.split(" ")[0]})
              </button>
            ) : (
              <Link href="/login" className="btn btn--primary btn--full">
                Masuk / Daftar
              </Link>
            )}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-menu__backdrop" onClick={() => setMobileOpen(false)} />
      )}
    </>
  );
}
