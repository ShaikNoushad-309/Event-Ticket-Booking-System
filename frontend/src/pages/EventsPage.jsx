import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import EventsHero from "../components/events/EventsHero";
import FilterSidebar from "../components/events/FilterSidebar";
import FilterDrawer from "../components/events/FilterDrawer";
import CategoryPills from "../components/events/CategoryPills";
import ResultsCount from "../components/events/ResultsCount";
import EventGrid from "../components/events/EventGrid";
import EventCard from "../components/events/EventCard";
import UserBookingActions from "../components/events/UserBookingActions";
import Pagination from "../components/common/Pagination";
import EmptyState from "../components/common/EmptyState";
import api from "../services/api";
import { toEventView } from "../utils/events";

const PAGE_SIZE = 6;

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState({ query: "", city: "All cities" });
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/api/events");
      setEvents(data.events.map(toEventView));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const visibleEvents = useMemo(() => {
    const query = search.query.trim().toLowerCase();
    const city = search.city;
    const categories = filters.categories || [];
    return events.filter((event) => {
      if (activeCategory !== "All" && event.category !== activeCategory) return false;
      if (categories.length && !categories.includes(event.category)) return false;
      if (query && !`${event.name} ${event.venue}`.toLowerCase().includes(query)) return false;
      if (city !== "All cities" && !event.venue.toLowerCase().includes(city.toLowerCase())) return false;
      if (filters.from && new Date(event.dateTime) < new Date(filters.from)) return false;
      if (filters.to && new Date(event.dateTime) > new Date(`${filters.to}T23:59:59`)) return false;
      if (filters.minPrice && event.minPrice < Number(filters.minPrice)) return false;
      if (filters.maxPrice && event.minPrice > Number(filters.maxPrice)) return false;
      if (filters.hideSoldOut === "on" && event.availableSeats <= 0) return false;
      if (filters.hideStarted === "on" && event.status === "started") return false;
      return true;
    });
  }, [activeCategory, events, filters, search]);

  const totalPages = Math.ceil(visibleEvents.length / PAGE_SIZE);
  const paginatedEvents = visibleEvents.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, filters, search]);

  const handleSearch = (values) => setSearch(values);
  const handleApplyFilters = (values) => setFilters(values);
  const handleClearFilters = () => setFilters({});

  const handleBook = async (eventId, quantity) => {
    try {
      const { data } = await api.post("/api/bookings", { eventId, quantity });
      if (!data.success) {
        toast.error(data.message);
        return;
      }
      toast.success("Seats booked successfully");
      await loadEvents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to book seats");
    }
  };

  return (
    <>
      <EventsHero onSearch={handleSearch} />

      <div className="mx-auto flex max-w-[1440px] items-start gap-8 px-4 pb-12 pt-5 md:px-8 md:pt-8 lg:px-12">
        <FilterSidebar onApply={handleApplyFilters} onClear={handleClearFilters} />

        <div className="min-w-0 flex-1">
          <CategoryPills active={activeCategory} onChange={setActiveCategory} onOpenFilters={() => setFiltersOpen(true)} />

          <div className="mb-3 mt-4 lg:mb-4 lg:mt-0">
            <ResultsCount count={visibleEvents.length} />
          </div>

          {loading ? (
            <EmptyState icon="⏳" title="Loading events" description="Fetching the latest event schedule." />
          ) : paginatedEvents.length === 0 ? (
            <EmptyState icon="🔎" title="No events found" description="Try a different search or clear the filters." />
          ) : (
            <EventGrid>
              {paginatedEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  actions={
                    <UserBookingActions
                      status={event.status}
                      maxTickets={Math.min(10, event.availableSeats)}
                      onBook={(qty) => handleBook(event.id, qty)}
                    />
                  }
                />
              ))}
            </EventGrid>
          )}

          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>

      <FilterDrawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />
    </>
  );
}
