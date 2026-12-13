import Logo from "../common/Logo";

const FEATURES = [
  "Search by category, date, city and price",
  "Pick how many tickets and book instantly",
  "Cancel upcoming bookings from one page",
];

/** Dark left panel — desktop only (lg+). */
export default function AuthHero() {
  return (
    <section className="hidden flex-col bg-ink px-12 py-14 lg:flex xl:px-[72px]">
      <Logo inverted />

      <h2 className="mb-4 mt-24 text-[44px] font-bold leading-[54px] text-white xl:text-5xl xl:leading-[56px]">
        Find an event.
        <br />
        Book your seats in seconds.
      </h2>
      <p className="mb-9 max-w-[480px] text-[17px] leading-[26px] text-[#C9C9DA]">
        Concerts, talks, comedy and workshops near you — all in one place.
      </p>

      <ul className="flex flex-col gap-4">
        {FEATURES.map((text) => (
          <li key={text} className="flex items-center gap-3.5 text-base text-[#E4E4F0]">
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#2A2A48] text-sm" aria-hidden="true">
              ✅
            </span>
            {text}
          </li>
        ))}
      </ul>

      {/* decorative ticket */}
      <div className="mt-auto flex w-[420px] max-w-full overflow-hidden rounded-2xl bg-white" aria-hidden="true">
        <div className="flex-1 px-5 py-[18px]">
          <div className="text-xs font-semibold tracking-[0.06em] text-muted">YOUR TICKET</div>
          <div className="mt-1 font-display text-lg font-semibold">Monsoon Indie Nights</div>
          <div className="mt-1 text-[13px] text-muted">18 Jan 2027 · Phoenix Arena</div>
        </div>
        <div className="flex w-[110px] flex-col items-center justify-center border-l-2 border-dashed border-line-strong bg-primary-soft">
          <div className="font-display text-[28px] font-bold text-primary-hover">×2</div>
          <div className="text-xs font-semibold text-primary-hover">tickets</div>
        </div>
      </div>
    </section>
  );
}
