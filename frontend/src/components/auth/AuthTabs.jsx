const TABS = [
  { id: "login", label: "Log in" },
  { id: "register", label: "Register" },
];

/** Segmented Log in / Register switch with a sliding highlight. */
export default function AuthTabs({ active, onChange }) {
  const index = TABS.findIndex((t) => t.id === active);

  return (
    <div role="tablist" aria-label="Account" className="relative grid grid-cols-2 rounded-xl bg-[#F1F1F6] p-1">
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(23,23,43,0.12)] transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`relative z-10 h-10 cursor-pointer rounded-[9px] text-[15px] font-semibold transition-colors ${
            active === tab.id ? "text-ink" : "text-muted hover:text-ink"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
