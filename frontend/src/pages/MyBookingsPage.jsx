import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import ResultsCount from "../components/events/ResultsCount";
import BookingsTable from "../components/bookings/BookingsTable";
import BookingList from "../components/bookings/BookingList";
import { ROUTES } from "../constants/routes";
import api from "../services/api";
import { toBookingView } from "../utils/bookings";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/api/bookings/my");
      setBookings(data.bookings.map(toBookingView));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Cancel this booking and release its seats?")) return;
    try {
      await api.patch(`/api/bookings/${bookingId}/cancel`);
      toast.success("Booking cancelled");
      await loadBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to cancel booking");
    }
  };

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

      {loading ? (
        <EmptyState icon="⏳" title="Loading bookings" description="Fetching your bookings." />
      ) : bookings.length === 0 ? (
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
