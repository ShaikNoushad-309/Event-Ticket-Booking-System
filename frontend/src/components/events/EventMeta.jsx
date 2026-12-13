/** One icon + text line on the card (venue, date). */
export default function EventMeta({ icon, children }) {
  return (
    <div className="flex items-center gap-2 text-sm leading-5 text-muted">
      <span className="flex-none text-[15px]" aria-hidden="true">{icon}</span>
      <span className="min-w-0 truncate">{children}</span>
    </div>
  );
}
