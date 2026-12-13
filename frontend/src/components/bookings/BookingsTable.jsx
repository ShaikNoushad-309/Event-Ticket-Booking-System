import StatusChip from "../common/StatusChip";
import BookingActionCell from "./BookingActionCell";
import { BOOKING_STATUS } from "../../constants/events";

const COLS = "grid grid-cols-[2.4fr_1.5fr_0.9fr_1fr_1.1fr_1.3fr] items-center gap-4 px-6";

/** Desktop (lg+) table view. */
export default function BookingsTable({ bookings, onCancel }) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-line bg-white lg:block" role="table" aria-label="My bookings">
      <div role="row" className={`${COLS} h-12 border-b border-line bg-subtle text-xs font-bold uppercase tracking-[0.06em] text-muted`}>
        <span role="columnheader">Event</span>
        <span role="columnheader">Date &amp; time</span>
        <span role="columnheader">Tickets</span>
        <span role="columnheader">Amount</span>
        <span role="columnheader">Status</span>
        <span role="columnheader" className="text-right">Action</span>
      </div>

      {bookings.map((b) => (
        <div key={b.id} role="row" className={`${COLS} min-h-[84px] border-b border-line-soft py-3 text-sm transition-colors last:border-b-0 hover:bg-subtle`}>
          <div role="cell">
            <div className="font-display text-base font-semibold leading-[22px]">{b.eventName}</div>
            <div className="mt-0.5 text-[13px] text-muted">{b.venue} · #{b.id}</div>
          </div>
          <span role="cell" className="text-ink-soft">{b.dateLabel}</span>
          <span role="cell">{b.tickets}</span>
          <b role="cell">{b.amountLabel}</b>
          <span role="cell"><StatusChip status={b.status} map={BOOKING_STATUS} /></span>
          <div role="cell" className="flex justify-end">
            <BookingActionCell booking={b} onCancel={onCancel} />
          </div>
        </div>
      ))}
    </div>
  );
}
