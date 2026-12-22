import { Link } from "react-router-dom";
import { aboutContent as a } from "../../data/websiteContent";
import PhotoTile from "../PhotoTile";
import PanelFooter from "./PanelFooter";
import SlidePanel from "./SlidePanel";

interface PanelProps {
  open: boolean;
  onClose: () => void;
}

/** About Us slide-in panel: the existing company introduction, services and photographs. */
export default function AboutPanel({ open, onClose }: PanelProps) {
  return (
    <SlidePanel open={open} onClose={onClose} label="About Us">
      <p className="eyebrow !text-white/60">{a.eyebrow}</p>
      <h2 className="display mt-5 text-[1.7rem] leading-snug text-white sm:text-[2rem]" style={{ letterSpacing: "0.24em" }}>
        {a.title}
      </h2>
      <p className="mt-6 font-serif text-[1.45rem] italic leading-snug text-white sm:text-[1.6rem]">{a.tagline}</p>

      <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.9] text-[#c4c7c0]">
        {a.paragraphs.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>

      <h3 className="display mt-12 text-xl text-white sm:text-2xl">{a.promiseHeading}</h3>
      <p className="mt-4 font-serif text-[1.4rem] italic leading-snug text-white/90">{a.promise}</p>
      <p className="mt-8 text-[0.98rem] leading-[1.9] text-[#c4c7c0]">{a.closing}</p>

      <div className="mt-12 columns-2 gap-3 text-left">
        {a.gallery.map((g) => (
          <div key={g.src} className="mb-3 break-inside-avoid">
            <PhotoTile src={g.src} alt={g.alt} />
          </div>
        ))}
      </div>

      <p className="eyebrow mt-14 !text-white/60">What We Do</p>
      <h3 className="display mt-4 text-xl text-white sm:text-2xl">Our Services</h3>
      <ul className="mt-6">
        {a.services.map((s) => (
          <li key={s} className="border-b border-white/15 py-4 font-serif text-xl text-white/90 first:border-t">
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <Link to="/contact" className="btn-light">
          Contact Us
        </Link>
      </div>

      <PanelFooter />
    </SlidePanel>
  );
}
