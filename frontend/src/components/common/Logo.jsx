import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

/** Brand mark. `inverted` for dark backgrounds (footer, auth hero). */
export default function Logo({ inverted = false, to = ROUTES.EVENTS, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-2.5 font-display text-xl font-bold no-underline ${inverted ? "text-white" : "text-ink"}`}
    >
      <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-primary text-lg" aria-hidden="true">
        🎟️
      </span>
      EventBook
    </Link>
  );
}
