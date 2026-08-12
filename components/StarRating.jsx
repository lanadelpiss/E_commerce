export default function StarRating({ rating, size = 14, showValue = false }) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));

  return (
    <span className="stars" style={{ "--star-size": `${size}px` }}>
      <span className="stars__row" aria-hidden="true">
        ★★★★★
      </span>
      <span
        className="stars__row stars__row--fill"
        style={{ width: `${percent}%` }}
        aria-hidden="true"
      >
        ★★★★★
      </span>
      {showValue && (
        <span className="stars__value">{rating.toFixed(1)}</span>
      )}
      <span className="sr-only">{rating} dari 5 bintang</span>
    </span>
  );
}
