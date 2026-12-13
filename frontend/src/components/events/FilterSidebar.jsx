import FilterPanel from "./FilterPanel";

/** Desktop (lg+) sticky sidebar. */
export default function FilterSidebar(props) {
  return (
    <aside aria-label="Filters" className="sticky top-24 hidden w-[280px] flex-none rounded-2xl border border-line bg-white px-5 pt-5 lg:block">
      <h2 className="pb-3.5 text-lg font-semibold">Filters</h2>
      <FilterPanel {...props} />
    </aside>
  );
}
