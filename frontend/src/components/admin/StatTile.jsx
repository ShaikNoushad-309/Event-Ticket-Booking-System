export default function StatTile({ label, value, tone = "default" }) {
  const danger = tone === "danger";
  return (
    <div className={`flex-1 rounded-xl px-3.5 py-3 ${danger ? "bg-danger-soft" : "bg-page"}`}>
      <div className={`text-xs font-semibold ${danger ? "text-danger" : "text-muted"}`}>{label}</div>
      <div className={`mt-0.5 font-display text-[22px] font-bold ${danger ? "text-danger" : "text-ink"}`}>{value}</div>
    </div>
  );
}
