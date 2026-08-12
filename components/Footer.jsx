"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Icon from "./icons";
import { useToast } from "@/context/ToastContext";

const SHOP_LINKS = [
  { href: "/products", label: "Semua Produk" },
  { href: "/categories", label: "Kategori" },
  { href: "/products?category=shoes", label: "Sepatu" },
  { href: "/products?category=fashion", label: "Fashion" },
  { href: "/products?category=gadget", label: "Gadget" },
  { href: "/purchases", label: "Hasil Pembelian" },
];

const HELP_LINKS = [
  { href: "/cart", label: "Keranjang" },
  { href: "/checkout", label: "Checkout" },
  { href: "/login", label: "Masuk" },
  { href: "/register", label: "Daftar" },
  { href: "/admin", label: "Dashboard Admin" },
  { href: "/privacy", label: "Kebijakan Privasi" },
  { href: "/terms", label: "Syarat & Ketentuan" },
];

export default function Footer() {
  const { show } = useToast();
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      show("Masukkan email yang valid", "error");
      return;
    }
    setEmail("");
    show("Berhasil berlangganan newsletter! 🎉", "success");
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo size="lg" />
            <p className="footer__desc">
              Nexezy adalah toko online modern untuk kebutuhan fashion,
              sepatu, gadget, elektronik, dan aksesoris. Belanja mudah, cepat,
              dan nyaman — langsung dari rumah.
            </p>
            <div className="footer__socials">
              {[
                { name: "instagram", label: "Instagram" },
                { name: "facebook", label: "Facebook" },
                { name: "twitter", label: "Twitter" },
                { name: "youtube", label: "YouTube" },
              ].map((s) => (
                <a
                  key={s.name}
                  href="#"
                  className="footer__social"
                  aria-label={s.label}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon name={s.name} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Belanja</h4>
            <ul className="footer__links">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Bantuan</h4>
            <ul className="footer__links">
              {HELP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Hubungi Kami</h4>
            <ul className="footer__contact">
              <li>
                <Icon name="map-pin" size={18} />
                <span>Jl. Merdeka No. 88, Jakarta Pusat</span>
              </li>
              <li>
                <Icon name="phone" size={18} />
                <span>+62 81310793490</span>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <span>laandelpis@gmail.com</span>
              </li>
            </ul>
            <form className="footer__newsletter" onSubmit={subscribe}>
              <label htmlFor="newsletter-email" className="footer__newsletter-label">
                Dapatkan promo eksklusif
              </label>
              <div className="footer__newsletter-row">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email kamu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" aria-label="Langganan">
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Nexezy. Dibuat dengan ❤️ untuk
            portofolio.
          </p>
          <div className="footer__payments" aria-label="Metode pembayaran">
            {["BCA", "Mandiri", "GoPay", "OVO", "DANA", "COD"].map((m) => (
              <span key={m} className="payment-badge">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
