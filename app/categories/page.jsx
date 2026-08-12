import Link from "next/link";
import Icon from "@/components/icons";
import ProductGrid from "@/components/ProductGrid";
import { categories, getProductsByCategory } from "@/data/products";

export const metadata = {
  title: "Kategori Produk",
};

export default function CategoriesPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <span>Kategori</span>
          </nav>
          <h1 className="page-header__title">Kategori Produk</h1>
          <p className="page-header__sub">
            Pilih kategori untuk menemukan produk yang kamu butuhkan
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: 48 }}>
        <div className="product-grid product-grid--3" style={{ marginBottom: 48 }}>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="category-card"
              style={{ "--cat-gradient": c.gradient }}
            >
              <span className="category-card__icon">{c.icon}</span>
              <span className="category-card__body">
                <strong className="category-card__name">{c.name}</strong>
                <span className="category-card__count">{c.tagline}</span>
              </span>
              <span className="category-card__arrow">→</span>
            </Link>
          ))}
        </div>

        {categories.map((c) => {
          const catProducts = getProductsByCategory(c.id);
          if (catProducts.length === 0) return null;
          return (
            <section key={c.id} className="section" style={{ paddingBlock: 24 }}>
              <div className="section-heading">
                <div>
                  <h2 className="section-heading__title" style={{ paddingLeft: 0 }}>
                    {c.icon} {c.name}
                  </h2>
                  <p className="section-heading__subtitle">{c.tagline}</p>
                </div>
                <Link
                  href={`/products?category=${c.id}`}
                  className="section-heading__link"
                >
                  Lihat Semua
                  <Icon name="arrow-right" size={16} />
                </Link>
              </div>
              <ProductGrid products={catProducts.slice(0, 4)} cols={4} />
            </section>
          );
        })}
      </div>
    </>
  );
}
