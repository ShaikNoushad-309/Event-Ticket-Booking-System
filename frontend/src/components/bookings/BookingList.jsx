import BookingCard from "./BookingCard";

/** Phone / tablet list (hidden on lg+, where the table shows). */
export default function BookingList({ bookings, onCancel }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
      {bookings.map((b) => (
        <BookingCard key={b.id} booking={b} onCancel={onCancel} />
      ))}
    </div>
  );
}
