import { CATEGORIES } from "../../constants/events";

const pill =
  "h-10 flex-none cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors whitespace-nowrap";

/** Phone/tablet quick filter row: [Filters] All Music Tech … (scrolls sideways). */
export default function CategoryPills({ active = "All", onChange, onOpenFilters, activeFilterCount = 0 }) {
  const options = ["All", ...CATEGORIES];

  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:hidden">
      <button type="button" onClick={onOpenFilters} className={`${pill} flex items-center gap-1.5 border-line-strong bg-white text-ink`}>
        <span aria-hidden="true">🎛️</span>Filters
        {activeFilterCount > 0 && (
          <span className="rounded-full bg-primary px-[7px] py-px text-[11px] font-bold text-white">{activeFilterCount}</span>
        )}
      </button>
      {options.map((cat) => (
        <button
          key={cat}
          type="button"
          aria-pressed={active === cat}
          onClick={() => onChange?.(cat)}
          className={`${pill} ${active === cat ? "border-primary bg-primary text-white" : "border-line-strong bg-white text-ink hover:bg-page"}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
