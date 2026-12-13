import { Link } from "react-router-dom";
import Logo from "../common/Logo";
import { FOOTER_COLUMNS } from "../../constants/navigation";

export default function Footer() {
  const linkCls = "text-[#C9C9DA] no-underline transition-colors hover:text-white";

  return (
    <footer className="bg-ink text-sm text-[#C9C9DA]">
      <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-8 md:px-8 md:pt-12 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between md:gap-12">
          <div className="max-w-[300px]">
            <Logo inverted />
            <p className="mt-3 leading-[22px]">Discover events near you and book tickets in a few taps.</p>
          </div>

          <div className="grid grid-cols-3 gap-6 md:gap-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-2.5">
                <h4 className="mb-1 font-sans text-sm font-semibold text-white">{col.title}</h4>
                {col.links.map((l) => (
                  <Link key={l.label} to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-[#2E2E48] pt-5 text-[13px] sm:flex-row sm:justify-between">
          <span>© 2026 EventBook. All rights reserved.</span>
          <span>Made for people who love going out.</span>
        </div>
      </div>
    </footer>
  );
}
