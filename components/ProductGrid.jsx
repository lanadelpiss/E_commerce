import ProductCard from "./ProductCard";

export default function ProductGrid({ products, cols = 4 }) {
  if (!products || products.length === 0) return null;

  return (
    <div className={`product-grid product-grid--${cols}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
