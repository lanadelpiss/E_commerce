import { Inter } from "next/font/google";
import Providers from "@/components/Providers";
import StorefrontShell from "@/components/StorefrontShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: {
    default: "Nexezy — Belanja Mudah, Cepat & Nyaman",
    template: "%s | Nexezy",
  },
  description:
    "Nexezy adalah toko online modern untuk fashion, sepatu, gadget, elektronik, dan aksesoris. Harga bersahabat, kualitas terjamin.",
  keywords: [
    "e-commerce",
    "belanja online",
    "fashion",
    "sepatu",
    "gadget",
    "elektronik",
    "aksesoris",
  ],
};

export const viewport = {
  themeColor: "#2563EB",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={inter.variable}>
      <body>
        <Providers>
          <StorefrontShell>{children}</StorefrontShell>
        </Providers>
      </body>
    </html>
  );
}
