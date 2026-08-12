import Link from "next/link";

/**
 * Button serbaguna: mendukung <button> maupun <Link>.
 * variant: primary | secondary | outline | ghost | danger
 * size: sm | md | lg
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  className = "",
  icon,
  ...rest
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? "btn--full" : "",
    loading ? "btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && <span className="btn__icon">{icon}</span>}
      <span>{loading ? "Memproses…" : children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...rest}
    >
      {content}
    </button>
  );
}
