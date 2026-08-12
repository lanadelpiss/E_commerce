"use client";

import Icon from "@/components/icons";

export default function Error({ reset }) {
  return (
    <div className="error-state">
      <span className="error-state__icon">
        <Icon name="alert" size={34} />
      </span>
      <h1 className="notfound__title">Maaf, terjadi kesalahan</h1>
      <p className="notfound__desc">
        Sepertinya ada yang tidak beres saat memuat halaman ini. Silakan coba
        lagi.
      </p>
      <button className="btn btn--primary btn--lg" onClick={reset}>
        <Icon name="refresh" size={18} />
        Coba Lagi
      </button>
    </div>
  );
}
