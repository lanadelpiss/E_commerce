import Link from "next/link";
import Icon from "./icons";

export default function SectionHeading({ title, subtitle, link, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        <h2 className="section-heading__title">{title}</h2>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>
      {link && (
        <Link href={link} className="section-heading__link">
          {linkLabel || "Lihat Semua"}
          <Icon name="arrow-right" size={16} />
        </Link>
      )}
    </div>
  );
}
