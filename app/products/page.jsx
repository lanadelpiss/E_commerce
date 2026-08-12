"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Icon from "@/components/icons";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import { ProductGridSkeleton } from "@/components/Skeleton";
import { categories, products, getCategory } from "@/data/products";
import { formatRupiah } from "@/utils/format";

const SORT_OPTIONS = [
  { value: "popular", label: "Terpopuler" },
  { value: "newest", label: "Terbaru" },
  { value: "price-asc", label: "Harga Terendah" },
  { value: "price-desc", label: "Harga Tertinggi" },
  { value: "rating", label: "Rating Tertinggi" },
];

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";
  const initialSort = searchParams.get("sort") || "popular";

  const [query, setQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : []
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMin, setAppliedMin] = useState("");
  const [appliedMax, setAppliedMax] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState(initialSort);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const isFirstRender = useRef(true);

  // Simulasi loading skeleton saat pertama render
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, []);

  // Sinkronkan dengan perubahan URL (?search= / ?category=)
  useEffect(() => {
    const cat = searchParams.get("category");
    const s = searchParams.get("search");
    setSelectedCategories(cat ? [cat] : []);
    setQuery(s || "");
  }, [searchParams]);

  // Simulasi loading singkat saat filter berubah (kecuali render pertama)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [selectedCategories, appliedMin, appliedMax, minRating, sort]);

  const filtered = useMemo(() => {
    let list = [...products];
    const q = query.trim().toLowerCase();

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          getCategory(p.category)?.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (appliedMin !== "") {
      list = list.filter((p) => p.price >= Number(appliedMin));
    }
    if (appliedMax !== "") {
      list = list.filter((p) => p.price <= Number(appliedMax));
    }
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        list.sort((a, b) => b.sold - a.sold);
    }
    return list;
  }, [query, selectedCategories, appliedMin, appliedMax, minRating, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(
      query.trim()
        ? `/products?search=${encodeURIComponent(query.trim())}`
        : "/products"
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setAppliedMin("");
    setAppliedMax("");
    setMinRating(0);
    setQuery("");
    setSort("popular");
    router.push("/products");
    setFilterOpen(false);
  };

  const removeChip = (type) => {
    if (type === "category") {
      setSelectedCategories([]);
      router.push("/products");
    } else if (type === "price") {
      setMinPrice("");
      setMaxPrice("");
      setAppliedMin("");
      setAppliedMax("");
    } else if (type === "rating") {
      setMinRating(0);
    } else if (type === "search") {
      setQuery("");
      router.push("/products");
    } else if (type === "sort") {
      setSort("popular");
    }
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    appliedMin !== "" ||
    appliedMax !== "" ||
    minRating > 0 ||
    query.trim() !== "" ||
    sort !== "popular";

  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Produk</span>
          </nav>
          <h1 className="page-header__title">Semua Produk</h1>
          <p className="page-header__sub">
            {filtered.length} produk tersedia untukmu
          </p>
        </div>
      </div>

      <div className="container products-layout">
        <FilterSidebar
          selectedCategories={selectedCategories}
          onToggleCategory={(id) =>
            setSelectedCategories((prev) =>
              prev.includes(id)
                ? prev.filter((c) => c !== id)
                : [...prev, id]
            )
          }
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPrice={setMinPrice}
          onMaxPrice={setMaxPrice}
          minRating={minRating}
          onMinRating={setMinRating}
          onApply={() => {
            setAppliedMin(minPrice);
            setAppliedMax(maxPrice);
          }}
          onClear={clearAll}
          open={filterOpen}
        />

        <div>
          {/* Toolbar */}
          <div className="products-toolbar">
            <button
              className="filter-drawer-btn"
              onClick={() => setFilterOpen((v) => !v)}
            >
              <Icon name="sliders" size={16} />
              Filter
            </button>

            <form className="products-toolbar__search" onSubmit={handleSearch}>
              <div className="search-panel__form" style={{ width: "100%" }}>
                <Icon name="search" size={18} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari produk…"
                  aria-label="Cari produk"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Bersihkan pencarian">
                    <Icon name="close" size={16} />
                  </button>
                )}
              </div>
            </form>

            <span className="products-toolbar__spacer" />

            <div className="products-sort">
              <label htmlFor="sort">Urutkan:</label>
              <select
                id="sort"
                className="select select--sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Chips filter aktif */}
          {hasActiveFilters && (
            <div className="active-chips">
              {query.trim() && (
                <span className="chip">
                  “{query}”{" "}
                  <button onClick={() => removeChip("search")} aria-label="Hapus pencarian">
                    <Icon name="close" size={12} />
                  </button>
                </span>
              )}
              {selectedCategories.map((c) => (
                <span key={c} className="chip">
                  {getCategory(c)?.name}{" "}
                  <button onClick={() => removeChip("category")} aria-label="Hapus kategori">
                    <Icon name="close" size={12} />
                  </button>
                </span>
              ))}
              {(appliedMin !== "" || appliedMax !== "") && (
                <span className="chip">
                  {appliedMin !== "" ? formatRupiah(appliedMin) : "0"} –{" "}
                  {appliedMax !== "" ? formatRupiah(appliedMax) : "∞"}{" "}
                  <button onClick={() => removeChip("price")} aria-label="Hapus harga">
                    <Icon name="close" size={12} />
                  </button>
                </span>
              )}
              {minRating > 0 && (
                <span className="chip">
                  ★ {minRating}+{" "}
                  <button onClick={() => removeChip("rating")} aria-label="Hapus rating">
                    <Icon name="close" size={12} />
                  </button>
                </span>
              )}
              {sort !== "popular" && (
                <span className="chip">
                  {SORT_OPTIONS.find((o) => o.value === sort)?.label}{" "}
                  <button onClick={() => removeChip("sort")} aria-label="Hapus sortir">
                    <Icon name="close" size={12} />
                  </button>
                </span>
              )}
              <button className="chip" onClick={clearAll} style={{ background: "#fef2f2", color: "var(--danger)" }}>
                Hapus semua
                <Icon name="close" size={12} />
              </button>
            </div>
          )}

          {/* Grid / skeleton / empty */}
          {loading ? (
            <ProductGridSkeleton count={8} cols={3} />
          ) : filtered.length > 0 ? (
            <div className="product-grid product-grid--3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon">
                <Icon name="search" size={34} />
              </span>
              <h3 className="empty-state__title">Belum ada produk</h3>
              <p className="empty-state__desc">
                Tidak ada produk yang cocok dengan filter atau pencarianmu.
                Coba ubah kata kunci atau bersihkan filter.
              </p>
              <button className="btn btn--primary" onClick={clearAll}>
                Bersihkan Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container" style={{ paddingBlock: 64 }}><ProductGridSkeleton count={8} cols={3} /></div>}>
      <ProductsContent />
    </Suspense>
  );
}
