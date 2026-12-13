/** Controlled − / value / + counter. */
export default function QuantityStepper({ value, onChange, min = 1, max = 10, disabled = false, label = "tickets" }) {
  const btn =
    "flex h-[42px] w-10 cursor-pointer items-center justify-center text-xl text-ink transition-colors hover:bg-page disabled:cursor-not-allowed disabled:text-[#A0A0B4] disabled:hover:bg-transparent";

  return (
    <div
      className={`flex h-11 flex-none items-center rounded-[10px] border border-line-strong ${disabled ? "bg-[#F4F4F8] text-muted" : "bg-white"}`}
    >
      <button type="button" className={`${btn} rounded-l-[10px]`} aria-label={`Fewer ${label}`} disabled={disabled || value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <span className="min-w-6 text-center text-[15px] font-semibold" aria-live="polite">
        {value}
      </span>
      <button type="button" className={`${btn} rounded-r-[10px]`} aria-label={`More ${label}`} disabled={disabled || value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
