import SearchBar from "./SearchBar";

export default function EventsHero({ onSearch }) {
  return (
    <section className="bg-primary-soft">
      <div className="mx-auto max-w-[1440px] px-4 pb-8 pt-6 md:px-8 md:pb-11 md:pt-10 lg:px-12">
        <h1 className="text-[26px] font-bold leading-8 md:text-[40px] md:leading-[48px]">Upcoming events</h1>
        <p className="mb-5 mt-1 text-sm leading-5 text-ink-soft md:mb-6 md:mt-2 md:text-base md:leading-6">
          Concerts, talks, comedy and workshops — find one and book your seats.
        </p>
        <SearchBar onSearch={onSearch} />
      </div>
    </section>
  );
}
