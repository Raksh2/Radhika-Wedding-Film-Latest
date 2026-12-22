import { business } from "../../data/websiteContent";
import InquiryForm from "../InquiryForm";
import MapBox from "./MapBox";
import PanelFooter from "./PanelFooter";
import SlidePanel from "./SlidePanel";

interface PanelProps {
  open: boolean;
  onClose: () => void;
}

/** Contact Us slide-in panel: details, inquiry form and map. */
export default function ContactPanel({ open, onClose }: PanelProps) {
  return (
    <SlidePanel open={open} onClose={onClose} label="Contact Us">
      <p className="eyebrow !text-white/60">Get in Touch</p>
      <h2 className="display mt-5 text-[1.7rem] leading-snug text-white sm:text-[2rem]" style={{ letterSpacing: "0.24em" }}>
        Let’s Plan Your Story
      </h2>
      <p className="mx-auto mt-5 max-w-sm font-serif text-xl italic text-white/70">
        Tell us about your celebration and we will get back to you.
      </p>

      <dl className="mt-10 space-y-6">
        <div>
          <dt className="eyebrow !text-white/55">Location</dt>
          <dd className="mt-2 font-serif text-xl text-white">{business.address}</dd>
        </div>
        {business.contacts.map((c) => (
          <div key={c.name}>
            <dt className="eyebrow !text-white/55">{c.name}</dt>
            <dd className="mt-2 font-serif text-xl text-white">
              <a href={c.href} className="hover:text-white/70">
                {c.display}
              </a>
            </dd>
          </div>
        ))}
        <div>
          <dt className="eyebrow !text-white/55">Email</dt>
          <dd className="mt-2 break-all font-serif text-xl text-white">
            <a href={`mailto:${business.email}`} className="hover:text-white/70">
              {business.email}
            </a>
          </dd>
        </div>
      </dl>

      <div className="mt-12 text-left">
        <InquiryForm />
      </div>

      {/* Map */}
      <div className="mt-14">
        <p className="eyebrow !text-white/60">Find Us</p>
        <div className="mt-5">
          <MapBox />
        </div>
      </div>

      <PanelFooter />
    </SlidePanel>
  );
}
