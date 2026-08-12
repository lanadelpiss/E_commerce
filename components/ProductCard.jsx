"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getCategory } from "@/data/products";
import { discountPercent, formatRupiah } from "@/utils/format";
import Icon from "./icons";
import StarRating from "./StarRating";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  const discount = discountPercent(product.price, product.originalPrice);
  const cat = getCategory(product.category);

  return (
    <article className="product-card">
      <Link
        href={`/product/${product.id}`}
        className="product-card__media"
        aria-label={product.name}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="product-card__img"
        />
        <div className="product-card__badges">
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
      </Link>

      <div className="product-card__body">
        <span className="product-card__cat">{cat?.name}</span>
        <Link href={`/product/${product.id}`} className="product-card__name">
          {product.name}
        </Link>

        <div className="product-card__rating">
          <StarRating rating={product.rating} size={13} />
          <span className="product-card__rating-count">
            ({product.reviews})
          </span>
        </div>

        <div className="product-card__price">
          <strong>{formatRupiah(product.price)}</strong>
          {product.originalPrice > 0 && (
            <del>{formatRupiah(product.originalPrice)}</del>
          )}
        </div>

        <button
          className="product-card__add"
          onClick={() => addItem(product.id, 1, product.name)}
          disabled={product.stock <= 0}
        >
          <Icon name="bag" size={16} />
          {product.stock > 0 ? "Tambah ke Keranjang" : "Stok Habis"}
        </button>
      </div>
    </article>
  );
}
