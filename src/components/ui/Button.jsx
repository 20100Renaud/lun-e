import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",
  href,
  disabled = false,
  onClick,
}) {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white",
    secondary: "border border-white/10 hover:border-blue-400 text-white",
  };

  const styles = `
    inline-flex items-center justify-center
    px-8 py-4 rounded-2xl
    transition-all duration-300
    font-medium
    backdrop-blur-md
    ${
      disabled
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:-translate-y-1"
    }
    ${variants[variant]}
  `;

  if (href) {
    return (
      <Link
        to={href}
        className={styles}
        aria-disabled={disabled}
        onClick={(e) => disabled && e.preventDefault()}
        tabIndex={disabled ? -1 : 0}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
