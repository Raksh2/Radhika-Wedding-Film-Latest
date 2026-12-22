import { business } from "../../data/websiteContent";
import SocialLinks from "../SocialLinks";

/** "Follow Us" block at the bottom of each panel (email + social links, open in a new tab). */
export default function PanelFooter() {
  return (
    <div className="mt-16 border-t border-white/15 pt-12">
      <h3 className="display text-xl text-white sm:text-2xl">Follow Us</h3>
      <SocialLinks className="mt-7 justify-center text-white" />
      <a href={`mailto:${business.email}`} className="mt-8 block break-all font-serif text-xl italic text-white/70 hover:text-white">
        {business.email}
      </a>
    </div>
  );
}
