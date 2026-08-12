import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProductGrid from "@/components/ProductGrid";
import PromoBanner from "@/components/PromoBanner";
import { latestProducts, bestSellerProducts } from "@/data/products";

export const metadata = {
  title: "Belanja Mudah, Cepat & Nyaman",
};

export default function HomePage() {
  return (
    <>
      <Hero />


      {/* Produk Terbaru */}
      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            title="Produk Terbaru"
            subtitle="Koleksi terbaru yang baru saja hadir di Nexezy"
            link="/products?sort=newest"
          />
          <ProductGrid products={latestProducts} />
        </div>
      </section>

      {/* Promo */}
      <section className="section">
        <div className="container">
          <PromoBanner />
        </div>
      </section>

      {/* Produk Terlaris */}
      <section className="section section--alt" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            title="Produk Terlaris"
            subtitle="Paling banyak dibeli dan paling disukai pelanggan"
            link="/products?sort=popular"
          />
          <ProductGrid products={bestSellerProducts} />
        </div>
      </section>
    </>
  );
}
