import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import HeroSlideshow from "../components/HeroSlideshow";
import AboutPanel from "../components/panels/AboutPanel";
import ContactPanel from "../components/panels/ContactPanel";

/** The slideshow remains full-screen while About and Contact open as panels. */
export default function Home() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const close = useCallback(() => navigate("/"), [navigate]);
  const aboutOpen = pathname === "/about";
  const contactOpen = pathname === "/contact";

  return (
    <main className="h-[100dvh] min-h-[480px] w-full">
      <HeroSlideshow />

      <AnimatePresence>
        {(aboutOpen || contactOpen) && (
          <motion.button
            key="backdrop"
            type="button"
            tabIndex={-1}
            aria-label="Close panel"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[55] cursor-default bg-black/45"
          />
        )}
      </AnimatePresence>

      <AboutPanel open={aboutOpen} onClose={close} />
      <ContactPanel open={contactOpen} onClose={close} />
    </main>
  );
}
