"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import Icon from "./icons";
import { useToast } from "@/context/ToastContext";

function getDeadline() {
  // Target: akhir hari ini (23:59:59) untuk simulasi flash sale
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function PromoBanner() {
  const { show } = useToast();
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [code, setCode] = useState("SALE50");

  useEffect(() => {
    setDeadline(getDeadline());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, deadline - now);
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  const copyCode = () => {
    try {
      navigator.clipboard.writeText(code);
      show("Kode promo disalin! 🎉", "success");
    } catch {
      show("Gunakan kode: " + code, "info");
    }
  };

  return (
    <section className="promo">
      <div className="promo__bg" aria-hidden="true" />
      <div className="container promo__inner">
        <div className="promo__content">
          <span className="promo__chip">
            <Icon name="zap" size={14} /> FLASH SALE
          </span>
          <h2 className="promo__title">
            Diskon hingga <span>50%</span> untuk produk pilihan!
          </h2>
          <p className="promo__desc">
            Periode terbatas hari ini saja. Gunakan kode promo saat checkout dan
            hemat lebih banyak.
          </p>

          <div className="promo__timer" role="timer" aria-label="Waktu tersisa">
            <div className="promo__time">
              <strong>{pad(hours)}</strong>
              <span>Jam</span>
            </div>
            <span className="promo__colon">:</span>
            <div className="promo__time">
              <strong>{pad(minutes)}</strong>
              <span>Menit</span>
            </div>
            <span className="promo__colon">:</span>
            <div className="promo__time">
              <strong>{pad(seconds)}</strong>
              <span>Detik</span>
            </div>
          </div>
        </div>

        <div className="promo__side">
          <button className="promo__code" onClick={copyCode} title="Salin kode">
            <span>Kode:</span>
            <strong>{code}</strong>
            <Icon name="copy" size={18} />
          </button>
          <Button href="/products" size="lg" variant="light">
            Belanja Sekarang
            <Icon name="arrow-right" size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
