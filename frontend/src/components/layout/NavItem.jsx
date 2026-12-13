import { NavLink } from "react-router-dom";

/** One nav link. `variant="menu"` = big row in the mobile drawer. */
export default function NavItem({ to, label, icon, variant = "bar", onClick }) {
  const styles = {
    bar: ({ isActive }) =>
      `rounded-[10px] px-3.5 py-2.5 text-[15px] no-underline transition-colors ${
        isActive ? "bg-primary-soft font-semibold text-primary-hover" : "font-medium text-muted hover:bg-page hover:text-ink"
      }`,
    menu: ({ isActive }) =>
      `flex h-12 items-center gap-3 rounded-xl px-3.5 text-[15px] font-semibold no-underline transition-colors ${
        isActive ? "bg-primary-soft text-primary-hover" : "text-ink hover:bg-page"
      }`,
  };

  return (
    <NavLink to={to} onClick={onClick} className={styles[variant]}>
      {variant === "menu" && <span aria-hidden="true">{icon}</span>}
      {label}
    </NavLink>
  );
}
