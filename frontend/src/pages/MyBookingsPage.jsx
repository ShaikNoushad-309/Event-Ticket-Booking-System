import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import ResultsCount from "../components/events/ResultsCount";
import BookingsTable from "../components/bookings/BookingsTable";
import BookingList from "../components/bookings/BookingList";
import { mockBookings } from "../data/mockData";
import { ROUTES } from "../constants/routes";

// Page 3 · My bookings — list + Cancel (same page for user and admin)
export default function MyBookingsPage() {
  const bookings = mockBookings; // TODO: replace with fetched bookings

  const handleCancel = (bookingId) => {}; // TODO: confirm + cancel API

  return (
    <div className="mx-auto max-w-290 px-4 pb-12 pt-6 md:px-8 md:pt-10">
      <PageHeader
        title="My bookings"
        description="You can cancel a booking any time before the event starts."
        action={
          <Button as={Link} to={ROUTES.EVENTS} className="self-start no-underline sm:self-auto">
            Browse events
          </Button>
        }
      />

      <div className="mb-4">
        <ResultsCount count={bookings.length} noun="bookings" />
      </div>

      {bookings.length === 0 ? (
        <EmptyState icon="🎫" title="No bookings yet" description="Events you book will show up here." />
      ) : (
        <>
          <BookingsTable bookings={bookings} onCancel={handleCancel} />
          <BookingList bookings={bookings} onCancel={handleCancel} />
        </>
      )}
    </div>
  );
}
