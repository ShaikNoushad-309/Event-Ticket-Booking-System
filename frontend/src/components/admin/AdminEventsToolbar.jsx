/** "All events (6)" + search box. */
export default function AdminEventsToolbar({ count, onSearch }) {
  return (
    <div className="mb-5 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:mt-10">
      <h2 className="text-xl font-semibold md:text-2xl">
        All events <span className="font-medium text-muted">({count})</span>
      </h2>
      <div className="relative w-full sm:w-[320px]">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true">🔍</span>
        <input
          type="search"
          aria-label="Search your events"
          placeholder="Search your events"
          onChange={(e) => onSearch?.(e.target.value)}
          className="h-11 w-full rounded-[10px] border border-line-strong bg-white pl-11 pr-3 text-[15px] placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15"
        />
      </div>
    </div>
  );
}
