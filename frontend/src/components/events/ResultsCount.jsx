export default function ResultsCount({ count, noun = "events" }) {
  return (
    <p className="text-sm text-muted md:text-[15px]">
      <b className="text-ink">{count}</b> {noun} found
    </p>
  );
}
