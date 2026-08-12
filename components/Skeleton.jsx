export function ProductCardSkeleton() {
  return (
    <div className="product-card skeleton-card">
      <div className="skeleton skeleton-card__media" />
      <div className="product-card__body">
        <div className="skeleton" style={{ width: "40%", height: 12 }} />
        <div className="skeleton" style={{ width: "85%", height: 16 }} />
        <div className="skeleton" style={{ width: "50%", height: 12 }} />
        <div className="skeleton" style={{ width: "60%", height: 18 }} />
        <div className="skeleton" style={{ height: 40, borderRadius: 8 }} />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8, cols = 4 }) {
  return (
    <div className={`product-grid product-grid--${cols}`}>
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
