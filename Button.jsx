import { Link } from "react-router-dom";
import "./Button.css";

/**
 * Polymorphic button: renders as an internal <Link>, an external <a>,
 * or a native <button>, depending on the props supplied.
 *
 * variant: "primary" | "secondary" | "accent" | "ghost"
 */
export default function Button({
  to,
  href,
  variant = "primary",
  icon,
  children,
  className = "",
  ...rest
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
        <span>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
