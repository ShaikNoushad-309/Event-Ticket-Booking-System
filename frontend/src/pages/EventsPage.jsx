import { useState } from "react";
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
import { mockEvents } from "../data/mockData";

// Page 2 · Events — search, filters, EventCard + booking
export default function EventsPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const events = mockEvents; // TODO: replace with fetched events

  const handleSearch = (values) => {};       // TODO
  const handleApplyFilters = (values) => {}; // TODO
  const handleClearFilters = () => {};       // TODO
  const handleBook = (eventId, qty) => {};   // TODO

  return (
    <>
      <EventsHero onSearch={handleSearch} />

      <div className="mx-auto flex max-w-[1440px] items-start gap-8 px-4 pb-12 pt-5 md:px-8 md:pt-8 lg:px-12">
        <FilterSidebar onApply={handleApplyFilters} onClear={handleClearFilters} />

        <div className="min-w-0 flex-1">
          <CategoryPills active={activeCategory} onChange={setActiveCategory} onOpenFilters={() => setFiltersOpen(true)} />

          <div className="mb-3 mt-4 lg:mb-4 lg:mt-0">
            <ResultsCount count={events.length} />
          </div>

          {events.length === 0 ? (
            <EmptyState icon="🔎" title="No events found" description="Try a different search or clear the filters." />
          ) : (
            <EventGrid>
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  actions={<UserBookingActions status={event.status} onBook={(qty) => handleBook(event.id, qty)} />}
                />
              ))}
            </EventGrid>
          )}

          <Pagination currentPage={page} totalPages={3} onPageChange={setPage} />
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
