"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Icon from "@/components/icons";
import Button from "@/components/Button";
import StarRating from "@/components/StarRating";
import QuantityStepper from "@/components/QuantityStepper";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { useCart } from "@/context/CartContext";
import {
  getProduct,
  getCategory,
  getRelatedProducts,
} from "@/data/products";
import { discountPercent, formatRupiah } from "@/utils/format";

function ProductDetailView({ product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [stockLeft, setStockLeft] = useState(product.stock);

  // Reset state saat pindah produk
  useEffect(() => {
    setQty(1);
    setActiveImage(0);
    setStockLeft(product.stock);
  }, [product.id, product.stock]);

  const cat = getCategory(product.category);
  const discount = discountPercent(product.price, product.originalPrice);
  const related = getRelatedProducts(product);

  const stockClass =
    stockLeft === 0
      ? "pd-info__stock--out"
      : stockLeft <= 10
      ? "pd-info__stock--low"
      : "pd-info__stock--in";
  const stockLabel =
    stockLeft === 0
      ? "Stok Habis"
      : stockLeft <= 10
      ? `Sisa ${stockLeft} — cepat checkout!`
      : `Stok tersedia (${stockLeft}+)`;

  const handleAdd = () => {
    if (stockLeft <= 0) return;
    addItem(product.id, qty, product.name);
    setStockLeft((s) => Math.max(0, s - qty));
  };

  const handleBuyNow = () => {
    if (stockLeft <= 0) return;
    addItem(product.id, qty, product.name);
    router.push("/checkout");
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="breadcrumb__sep">/</span>
            <Link href="/products">Produk</Link>
            <span className="breadcrumb__sep">/</span>
            <Link href={`/products?category=${cat?.id}`}>{cat?.name}</Link>
            <span className="breadcrumb__sep">/</span>
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className="product-detail">
          {/* Gallery */}
          <div className="gallery">
            <div className="gallery__main">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className="gallery__badges">
                {discount > 0 && (
                  <span className="badge badge--danger">-{discount}%</span>
                )}
                {product.isNew && <span className="badge badge--success">BARU</span>}
                {product.isBestSeller && (
                  <span className="badge badge--amber">
                    <Icon name="flame" size={12} /> LARIS
                  </span>
                )}
              </div>
            </div>
            <div className="gallery__thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`gallery__thumb ${
                    activeImage === i ? "gallery__thumb--active" : ""
                  }`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Lihat gambar ${i + 1}`}
                >
                  <Image src={img} alt="" fill sizes="84px" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="pd-info">
            <span className="pd-info__cat">{cat?.name}</span>
            <h1 className="pd-info__title">{product.name}</h1>

            <div className="pd-info__rating">
              <StarRating rating={product.rating} size={16} showValue />
              <span className="pd-info__rating-reviews">
                {product.reviews} ulasan
              </span>
              <span className="pd-info__rating-sold">
                <Icon name="box" size={15} />
                {product.sold}+ terjual
              </span>
            </div>

            <div className="pd-info__price">
              <span className="pd-info__price-current">
                {formatRupiah(product.price)}
              </span>
              {product.originalPrice > 0 && (
                <>
                  <del className="pd-info__price-original">
                    {formatRupiah(product.originalPrice)}
                  </del>
                  <span className="badge badge--danger">
                    Hemat {discount}%
                  </span>
                </>
              )}
            </div>

            <span className={`pd-info__stock ${stockClass}`}>
              <span className="dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
              {stockLabel}
            </span>

            <p className="pd-info__desc">{product.description}</p>

            <ul className="pd-info__features">
              {product.features.map((f) => (
                <li key={f}>
                  <Icon name="check-circle" size={17} className="icon" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="pd-info__buy">
              <div className="pd-info__buy-row">
                <span className="pd-info__buy-label">Jumlah</span>
                <QuantityStepper
                  value={qty}
                  onChange={setQty}
                  max={Math.max(1, Math.min(99, stockLeft))}
                />
              </div>
              <div className="pd-info__buy-actions">
                <Button variant="outline" size="lg" onClick={handleAdd} disabled={stockLeft <= 0}>
                  <Icon name="bag" size={18} />
                  Tambah ke Keranjang
                </Button>
                <Button size="lg" onClick={handleBuyNow} disabled={stockLeft <= 0}>
                  <Icon name="zap" size={18} />
                  Beli Sekarang
                </Button>
              </div>
            </div>

            <div className="pd-info__meta">
              <div className="pd-meta-item">
                <Icon name="truck" size={22} />
                <div>
                  <strong>Gratis Ongkir</strong>
                  <small>Min. Rp500.000</small>
                </div>
              </div>
              <div className="pd-meta-item">
                <Icon name="shield" size={22} />
                <div>
                  <strong>100% Original</strong>
                  <small>Garansi resmi</small>
                </div>
              </div>
              <div className="pd-meta-item">
                <Icon name="refresh" size={22} />
                <div>
                  <strong>Mudah Ditukar</strong>
                  <small>7 hari pengembalian</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section" style={{ paddingTop: 0 }}>
            <SectionHeading
              title="Produk Serupa"
              subtitle={`Lengkap koleksimu dengan produk ${cat?.name} lainnya`}
              link={`/products?category=${cat?.id}`}
            />
            <ProductGrid products={related} cols={4} />
          </section>
        )}
      </div>
    </>
  );
}

export default function ProductPage() {
  const { id } = useParams();
  const [ready, setReady] = useState(false);

  // Hindari useParams undefined saat SSR
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  const product = getProduct(id);
  if (!product) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: 64 }}>
          <span className="empty-state__icon">
            <Icon name="alert" size={34} />
          </span>
          <h3 className="empty-state__title">Produk tidak ditemukan</h3>
          <p className="empty-state__desc">
            Maaf, produk yang kamu cari tidak tersedia atau sudah dihapus.
          </p>
          <Button href="/products">Lihat Semua Produk</Button>
        </div>
      </div>
    );
  }

  return <ProductDetailView product={product} />;
}
