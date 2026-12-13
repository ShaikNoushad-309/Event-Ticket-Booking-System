import StatusChip from "../common/StatusChip";
import BookingActionCell from "./BookingActionCell";
import { BOOKING_STATUS } from "../../constants/events";

function Stat({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
    </div>
  );
}

/** Phone / tablet card view of one booking. */
export default function BookingCard({ booking, onCancel }) {
  return (
    <article className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-[22px]">{booking.eventName}</h3>
          <p className="mt-0.5 text-[13px] text-muted">{booking.venue} · #{booking.id}</p>
        </div>
        <StatusChip status={booking.status} map={BOOKING_STATUS} />
      </div>

      <p className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
        <span aria-hidden="true">📅</span>{booking.dateLabel}
      </p>

      <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-page p-3">
        <Stat label="Tickets" value={booking.tickets} />
        <Stat label="Amount" value={booking.amountLabel} />
      </dl>

      <div className="mt-4">
        <BookingActionCell booking={booking} onCancel={onCancel} fullWidth />
      </div>
    </article>
  );
}
