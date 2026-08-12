import Link from "next/link";
import LogoMark from "./LogoMark";

export default function Logo({ size = "md", href = "/" }) {
  return (
    <Link href={href} className={`logo logo--${size}`} aria-label="Nexezy - Beranda">
      <span className="logo__mark">
        <LogoMark size={size === "lg" ? 46 : 40} />
      </span>
      <span className="logo__text">
        Nex<span className="logo__text-accent">ezy</span>
      </span>
    </Link>
  );
}
