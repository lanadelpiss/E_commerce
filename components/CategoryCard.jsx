import Link from "next/link";
import { getProductsByCategory } from "@/data/products";

export default function CategoryCard({ category }) {
  const count = getProductsByCategory(category.id).length;

  return (
    <Link
      href={`/products?category=${category.id}`}
      className="category-card"
      style={{ "--cat-gradient": category.gradient }}
    >
      <span className="category-card__icon">{category.icon}</span>
      <span className="category-card__body">
        <strong className="category-card__name">{category.name}</strong>
        <span className="category-card__count">
          {count} produk
        </span>
      </span>
      <span className="category-card__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
