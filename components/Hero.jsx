import Button from "./Button";
import StarRating from "./StarRating";
import Icon from "./icons";
import LogoMark from "./LogoMark";

const FEATURES = [
  { icon: "truck", label: "Gratis ongkir", sub: "Min. belanja Rp500rb" },
  { icon: "shield", label: "Garansi resmi", sub: "100% original" },
  { icon: "refresh", label: "Mudah ditukar", sub: "7 hari pengembalian" },
  { icon: "cash", label: "Bayar fleksibel", sub: "Transfer, e-wallet, COD" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <Icon name="sparkles" size={16} />
            Toko Online #1 Favorit Anak Muda
          </span>
          <h1 className="hero__title">
            Belanja Mudah,
            <br />
            <span className="hero__title-accent">Cepat &amp; Nyaman</span>
          </h1>
          <p className="hero__subtitle">
            Temukan produk favoritmu dengan mudah — dari fashion, sepatu,
            gadget, hingga elektronik. Harga bersahabat, kualitas terjamin.
          </p>

          <div className="hero__cta">
            <Button href="/products" size="lg">
              Belanja Sekarang
              <Icon name="arrow-right" size={18} />
            </Button>
            <Button href="/categories" variant="outline" size="lg">
              Jelajahi Kategori
            </Button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <strong>25K+</strong>
              <span>Produk pilihan</span>
            </div>
            <div className="hero__stat">
              <strong>15K+</strong>
              <span>Pelanggan puas</span>
            </div>
            <div className="hero__stat">
              <strong>
                <StarRating rating={4.8} />
              </strong>
              <span>Rating rata-rata</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__product hero__product--main hero__product--logo">
            <LogoMark className="hero__product-logo" />
            <span className="hero__product-glow" aria-hidden="true" />
          </div>

          <div className="hero__float hero__float--1">
            <span className="hero__float-icon">🚚</span>
            <div>
              <strong>Gratis Ongkir</strong>
              <small>Min. belanja Rp500rb</small>
            </div>
          </div>
          <div className="hero__float hero__float--2">
            <StarRating rating={4.9} />
            <div>
              <strong>4.9/5.0</strong>
              <small>2.400+ ulasan</small>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero__features">
          {FEATURES.map((f) => (
            <div key={f.label} className="hero__feature">
              <span className="hero__feature-icon">
                <Icon name={f.icon} size={22} />
              </span>
              <div>
                <strong>{f.label}</strong>
                <small>{f.sub}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
