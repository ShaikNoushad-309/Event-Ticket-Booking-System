import Checkbox from "../common/Checkbox";
import Input from "../common/Input";
import Button from "../common/Button";
import { CATEGORIES } from "../../constants/events";

function FilterGroup({ title, children }) {
  return (
    <fieldset className="border-t border-line-soft py-[18px]">
      <legend className="sr-only">{title}</legend>
      <span className="mb-2 block text-[13px] font-semibold text-ink" aria-hidden="true">{title}</span>
      {children}
    </fieldset>
  );
}

/**
 * Filter form (category, date range, price, availability).
 * Used inside the desktop sidebar AND the mobile filter drawer.
 * `categoryCounts` = { Music: 12, ... } (optional)
 */
export default function FilterPanel({ categoryCounts = {}, onApply, onClear }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    onApply?.({ ...Object.fromEntries(fd), categories: fd.getAll("categories") });
  };

  return (
    <form onSubmit={handleSubmit} onReset={() => onClear?.()}>
      <FilterGroup title="Category">
        {CATEGORIES.map((cat) => (
          <Checkbox key={cat} name="categories" value={cat} label={cat} count={categoryCounts[cat]} />
        ))}
      </FilterGroup>

      <FilterGroup title="Date range">
        <div className="flex flex-col gap-2">
          <Input name="from" type="date" aria-label="From date" />
          <Input name="to" type="date" aria-label="To date" />
        </div>
      </FilterGroup>

      <FilterGroup title="Price (₹)">
        <div className="grid grid-cols-2 gap-2">
          <Input name="minPrice" type="number" min="0" placeholder="Min" aria-label="Minimum price" />
          <Input name="maxPrice" type="number" min="0" placeholder="Max" aria-label="Maximum price" />
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <Checkbox name="hideSoldOut" label="Hide sold-out events" />
        <Checkbox name="hideStarted" label="Hide events that started" />
      </FilterGroup>

      <div className="flex gap-2 border-t border-line-soft py-[18px]">
        <Button type="reset" variant="outline" className="flex-1">
          Clear all
        </Button>
        <Button type="submit" className="flex-1">
          Apply
        </Button>
      </div>
    </form>
  );
}
