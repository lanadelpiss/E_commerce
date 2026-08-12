"use client";

import Icon from "./icons";
import { categories, products } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD, formatRupiah } from "@/utils/format";

const RATING_OPTIONS = [4, 3, 2];

export default function FilterSidebar({
  selectedCategories,
  onToggleCategory,
  minPrice,
  maxPrice,
  onMinPrice,
  onMaxPrice,
  minRating,
  onMinRating,
  onApply,
  onClear,
  open = false,
}) {
  const countByCategory = (id) =>
    products.filter((p) => p.category === id).length;

  return (
    <aside className={`filter-panel ${open ? "filter-panel--open" : ""}`}>
      <div className="filter-group">
        <h3 className="filter-group__title">
          <Icon name="sliders" size={16} className="icon" />
          Kategori
        </h3>
        <div className="filter-options">
          {categories.map((c) => (
            <label key={c.id} className="filter-check">
              <input
                type="checkbox"
                checked={selectedCategories.includes(c.id)}
                onChange={() => onToggleCategory(c.id)}
              />
              {c.name}
              <span className="count">{countByCategory(c.id)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3 className="filter-group__title">
          <Icon name="wallet" size={16} className="icon" />
          Harga
        </h3>
        <div className="filter-price">
          <input
            type="number"
            className="input"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onMinPrice(e.target.value)}
            min="0"
            aria-label="Harga minimum"
          />
          <span className="filter-price__sep">–</span>
          <input
            type="number"
            className="input"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onMaxPrice(e.target.value)}
            min="0"
            aria-label="Harga maksimum"
          />
        </div>
        <button className="filter-apply btn btn--primary btn--sm btn--full" onClick={onApply}>
          Terapkan Harga
        </button>
        <p className="field__hint" style={{ marginTop: 8 }}>
          Gratis ongkir min. belanja {formatRupiah(FREE_SHIPPING_THRESHOLD)}
        </p>
      </div>

      <div className="filter-group">
        <h3 className="filter-group__title">
          <Icon name="star" size={16} className="icon" />
          Rating
        </h3>
        <div className="filter-options">
          {RATING_OPTIONS.map((r) => (
            <label key={r} className="filter-rating-option">
              <input
                type="radio"
                name="rating"
                checked={minRating === r}
                onChange={() => onMinRating(r)}
              />
              <span>
                {"★".repeat(r)}
                <span style={{ color: "#d1d5db" }}>{"★".repeat(5 - r)}</span>
                <span style={{ marginLeft: 6, color: "var(--text-muted)" }}>
                  {r}.0 ke atas
                </span>
              </span>
            </label>
          ))}
          <label className="filter-rating-option">
            <input
              type="radio"
              name="rating"
              checked={minRating === 0}
              onChange={() => onMinRating(0)}
            />
            <span style={{ color: "var(--text-muted)" }}>Semua rating</span>
          </label>
        </div>
      </div>

      <button className="filter-clear" onClick={onClear}>
        Reset Semua Filter
      </button>
    </aside>
  );
}
