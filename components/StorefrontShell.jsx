"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "./BackToTop";

/**
 * Kerangka halaman toko (beranda & halaman belanja).
 * Area admin (/admin) TIDAK memakai Navbar/Footer/BackToTop agar
 * tampilannya terpisah total dari tampilan pembeli.
 */
export default function StorefrontShell({ children }) {
  const pathname = usePathname();
  const isAdminArea = pathname.startsWith("/admin");

  if (isAdminArea) {
    return <main className="main main--admin">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="main">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
