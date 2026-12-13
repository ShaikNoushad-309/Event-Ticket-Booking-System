import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import EventGrid from "../components/events/EventGrid";
import EventCard from "../components/events/EventCard";
import EventFormPanel from "../components/admin/EventFormPanel";
import AdminEventsToolbar from "../components/admin/AdminEventsToolbar";
import AdminEventActions from "../components/admin/AdminEventActions";
import SeatsProgress from "../components/admin/SeatsProgress";
import AddSeatsModal from "../components/admin/AddSeatsModal";
import api from "../services/api";
import { eventFormToPayload, toEventView } from "../utils/events";

export default function AdminDashboardPage() {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [seatsEvent, setSeatsEvent] = useState(null);
  const [seatsModalOpen, setSeatsModalOpen] = useState(false);

  const loadEvents = async () => {
    try {
      const { data } = await api.get("/api/events");
      setEvents(data.events.map(toEventView));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load events");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const visibleEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return events;
    return events.filter((event) =>
      `${event.name} ${event.venue} ${event.category}`.toLowerCase().includes(normalizedQuery),
    );
  }, [events, query]);

  const openCreate = () => {
    setEditingEvent(null);
    setFormOpen((open) => !open);
  };

  const openEdit = (event) => {
    setEditingEvent(event);
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingEvent(null);
  };

  const openAddSeats = (event) => {
    setSeatsEvent(event);
    setSeatsModalOpen(true);
  };

  const handleSaveEvent = async (values) => {
    try {
      const payload = eventFormToPayload(values);
      if (editingEvent) {
        await api.put(`/api/events/${editingEvent.id}`, payload);
        toast.success("Event updated");
      } else {
        await api.post("/api/events", payload);
        toast.success("Event created");
      }
      closeForm();
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save event");
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await api.delete(`/api/events/${eventId}`);
      toast.success("Event deleted");
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete event");
    }
  };

  const handleAddSeats = async (eventId, seats) => {
    const event = events.find((item) => item.id === eventId);
    if (!event) return;
    try {
      await api.put(`/api/events/${eventId}`, {
        totalSeats: event.totalSeats + seats,
        availableSeats: event.availableSeats + seats,
      });
      toast.success("Seats added");
      setSeatsModalOpen(false);
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add seats");
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-6 md:px-8 md:pt-10 lg:px-12">
      <PageHeader title="Admin dashboard" description="Create events, edit details and manage seats." />

      <EventFormPanel
        open={formOpen}
        onToggle={editingEvent ? closeForm : openCreate}
        mode={editingEvent ? "edit" : "create"}
        editingEvent={editingEvent}
        onSubmit={handleSaveEvent}
        onCancel={closeForm}
      />

      <AdminEventsToolbar count={visibleEvents.length} onSearch={setQuery} />

      {visibleEvents.length === 0 ? (
        <EmptyState icon="🗓️" title="No events yet" description="Create your first event using the form above." />
      ) : (
        <EventGrid columns="md:grid-cols-2 lg:grid-cols-3">
          {visibleEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              actions={
                <AdminEventActions
                  onEdit={() => openEdit(event)}
                  onAddSeats={() => openAddSeats(event)}
                  onDelete={() => handleDeleteEvent(event.id)}
                />
              }
            >
              <SeatsProgress booked={event.bookedSeats} total={event.totalSeats} />
            </EventCard>
          ))}
        </EventGrid>
      )}

      <AddSeatsModal
        open={seatsModalOpen}
        event={seatsEvent}
        onClose={() => setSeatsModalOpen(false)}
        onSubmit={handleAddSeats}
      />
    </div>
  );
}
