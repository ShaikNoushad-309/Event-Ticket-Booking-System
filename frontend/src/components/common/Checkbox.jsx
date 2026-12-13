/** Checkbox row with optional right-aligned count (used in filters). */
export default function Checkbox({ label, count, className = "", ...props }) {
  return (
    <label className={`flex h-9 cursor-pointer items-center gap-2.5 text-sm text-ink ${className}`}>
      <input type="checkbox" className="h-[18px] w-[18px] cursor-pointer accent-primary" {...props} />
      <span>{label}</span>
      {count != null && <span className="ml-auto text-[13px] text-muted">{count}</span>}
    </label>
  );
}
