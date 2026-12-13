import Chip from "../common/Chip";
import StatusChip from "../common/StatusChip";
import EventMeta from "./EventMeta";
import { EVENT_STATUS } from "../../constants/events";

/**
 * Shared EventCard for user + admin.
 *  - `children` → extra body content (e.g. <SeatsProgress /> for admin)
 *  - `actions`  → footer (e.g. <UserBookingActions /> or <AdminEventActions />)
 */
export default function EventCard({ event, actions, children }) {
  const { name, category, venue, dateLabel, priceLabel, status } = event;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(23,23,43,0.08)]">
      <div className="flex h-16 items-center justify-between bg-primary-soft px-4">
        <Chip className="bg-white text-primary-hover">{category}</Chip>
        <StatusChip status={status} map={EVENT_STATUS} />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="mb-1 text-lg font-semibold leading-6">{name}</h3>
        <EventMeta icon="📍">{venue}</EventMeta>
        <EventMeta icon="📅">{dateLabel}</EventMeta>
        <div className="mt-1.5 flex items-baseline gap-1.5 text-[13px] text-muted">
          Tickets <b className="text-[17px] font-bold text-ink">{priceLabel}</b>
        </div>
        {children}
      </div>

      {actions && <div className="flex items-center gap-2.5 border-t border-line-soft px-4 py-3.5">{actions}</div>}
    </article>
  );
}
