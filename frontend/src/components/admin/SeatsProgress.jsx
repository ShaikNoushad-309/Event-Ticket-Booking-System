/** "Seats booked 278 / 300" + bar (turns red when full). */
export default function SeatsProgress({ booked, total }) {
  const pct = total > 0 ? Math.min(100, Math.round((booked / total) * 100)) : 0;
  const full = booked >= total;
  const fmt = (n) => n.toLocaleString("en-IN");

  return (
    <div className="mt-1.5">
      <div className="flex justify-between text-[13px] text-muted">
        <span>Seats booked</span>
        <span className="font-semibold text-ink">{fmt(booked)} / {fmt(total)}</span>
      </div>
      <div
        className="mt-1.5 h-1.5 rounded-full bg-disabled"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Seats booked"
      >
        <div className={`h-1.5 rounded-full transition-[width] duration-500 ${full ? "bg-danger" : "bg-primary"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
