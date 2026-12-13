import Select from "../common/Select";
import Button from "../common/Button";
import { CITIES } from "../../constants/events";

/** Search + city + button. Stacks on phones, one row from md. */
export default function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(Object.fromEntries(new FormData(e.currentTarget)));
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex max-w-[880px] flex-col gap-2 rounded-2xl border border-line bg-white p-2 shadow-[0_6px_20px_rgba(67,56,202,0.10)] md:flex-row"
    >
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true">🔍</span>
        <input
          name="query"
          type="search"
          aria-label="Search events"
          placeholder="Search events, venues or artists"
          className="h-12 w-full rounded-[10px] border border-transparent bg-white pl-11 pr-3 text-[15px] placeholder:text-muted/70 focus:border-primary focus:outline-none md:h-[52px]"
        />
      </div>
      <div className="flex gap-2">
        <Select name="city" aria-label="City" options={CITIES} className="flex-1 md:w-[200px]" selectClassName="h-12 md:h-[52px]" />
        <Button type="submit" className="h-12 px-6 md:h-[52px] md:px-7">
          Search
        </Button>
      </div>
    </form>
  );
}
