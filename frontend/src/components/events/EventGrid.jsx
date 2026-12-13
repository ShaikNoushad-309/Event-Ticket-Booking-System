/** Responsive card grid. `columns` = classes for the breakpoints you need. */
export default function EventGrid({ children, columns = "sm:grid-cols-2 xl:grid-cols-3" }) {
  return <div className={`grid grid-cols-1 gap-4 md:gap-6 ${columns}`}>{children}</div>;
}
