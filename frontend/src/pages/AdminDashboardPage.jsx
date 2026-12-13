import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import EventGrid from "../components/events/EventGrid";
import EventCard from "../components/events/EventCard";
import EventFormPanel from "../components/admin/EventFormPanel";
import AdminEventsToolbar from "../components/admin/AdminEventsToolbar";
import AdminEventActions from "../components/admin/AdminEventActions";
import SeatsProgress from "../components/admin/SeatsProgress";
import AddSeatsModal from "../components/admin/AddSeatsModal";
import { mockEvents } from "../data/mockData";

// Page 4 · Admin dashboard — add / edit / delete / add seats
export default function AdminDashboardPage() {
  const events = mockEvents; // TODO: replace with fetched events

  // ---- UI state only ----
  const [formOpen, setFormOpen] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [seatsEvent, setSeatsEvent] = useState(null);
  const [seatsModalOpen, setSeatsModalOpen] = useState(false);

  const openCreate = () => {
    setEditingEvent(null);
    setFormOpen((o) => !o);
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

  // ---- TODO: wire these to your API ----
  const handleSaveEvent = (values) => {};
  const handleDeleteEvent = (eventId) => {};
  const handleAddSeats = (eventId, seats) => setSeatsModalOpen(false);
  const handleSearch = (query) => {};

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

      <AdminEventsToolbar count={events.length} onSearch={handleSearch} />

      {events.length === 0 ? (
        <EmptyState icon="🗓️" title="No events yet" description="Create your first event using the form above." />
      ) : (
        <EventGrid columns="md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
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
