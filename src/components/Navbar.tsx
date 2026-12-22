import { Link, useLocation } from "react-router-dom";
import { House, Mail, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { IMAGES } from "../data/images";
import { business, navLinks } from "../data/websiteContent";

/** One icon per navigation item (matched by label from websiteContent.ts) */
const icons: Record<string, LucideIcon> = {
  Home: House,
  "About Us": UserRound,
  "Contact Us": Mail,
};

/**
 * Transparent navigation over the slideshow: logo on the left, three icons on
 * the right. About Us and Contact Us open slide-in panels (see pages/Home.tsx).
 */
export default function Navbar() {
  const { pathname } = useLocation();
  const isActive = (to: string) => (to === "/" ? pathname !== "/about" && pathname !== "/contact" : pathname === to);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-12 md:py-6">
        <Link to="/" aria-label={`${business.name} home`}>
          <img src={IMAGES.logo} alt={`${business.name} logo`} className="h-14 w-auto invert md:h-[4.25rem]" />
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-1 md:gap-4">
            {navLinks.map((l) => {
              const Icon = icons[l.label];
              const active = isActive(l.to);
              return (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    aria-label={l.label}
                    aria-current={active ? "page" : undefined}
                    className="group relative flex h-11 w-11 items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 md:h-12 md:w-12"
                  >
                    <Icon
                      className={`h-[22px] w-[22px] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-75 group-hover:opacity-100"}`}
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1 h-px bg-current transition-all duration-300 ${active ? "w-5 opacity-100" : "w-0 opacity-0 group-hover:w-3 group-hover:opacity-70"}`}
                    />
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute left-1/2 top-full z-50 mt-1 hidden -translate-x-1/2 whitespace-nowrap bg-ink px-2.5 py-1 text-[0.62rem] uppercase text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
                      style={{ letterSpacing: "0.2em" }}
                    >
                      {l.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
