import { useId } from "react";

/**
 * LogoMark — Logo Nexezy berbasis SVG (tanpa file gambar).
 * Kotak biru gradien + ikon tas putih + aksen sparkle.
 * Tajam di semua ukuran, memakai warna brand dari design system.
 */
export default function LogoMark({ size = 40, className = "" }) {
  const uid = useId();
  const gradId = `nexezy-grad-${uid}`;
  const shineId = `nexezy-shine-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="4"
          y1="4"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient
          id={shineId}
          x1="0"
          y1="0"
          x2="0"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" stopOpacity="0.38" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Latar badge */}
      <rect width="48" height="48" rx="13" fill={`url(#${gradId})`} />

      {/* Kilau halus di bagian atas */}
      <path
        d="M4 13C4 8.03 8.03 4 13 4h22c4.97 0 9 4.03 9 9v4H4v-4Z"
        fill={`url(#${shineId})`}
      />

      {/* Ikon tas belanja (konsisten dengan icon set situs) */}
      <g
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(12 11)"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </g>

      {/* Aksen sparkle */}
      <path
        d="M39.5 7.6l1.1 3.4 3.4 1.1-3.4 1.1-1.1 3.4-1.1-3.4-3.4-1.1 3.4-1.1 1.1-3.4Z"
        fill="#FDE68A"
      />
    </svg>
  );
}
