import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FADE_DURATION_S, heroSources, PORTRAIT_QUERY, slides, SLIDE_INTERVAL_MS } from "../data/slideshowData";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-screen automatic slideshow with no visible controls.
 *
 * Image structure (same idea as professional photography sites):
 *  - every slide has a wide version for desktops/laptops and a tall version for phones,
 *    each composed so the subject stays in frame;
 *  - the picture always fills the screen edge to edge (object-fit: cover), with no borders;
 *  - the browser picks the right file and sharpness for the screen (srcset), so it stays crisp
 *    on laptops, large monitors and high-density phone screens.
 * Transition: the old photograph fades out, then the new one fades in (they never overlap).
 * One timer runs at a time; it stops while the tab is hidden.
 */
export default function HeroSlideshow() {
  const reduce = useReducedMotion();
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);

  // Preload the next two photographs (the version this screen will use)
  useEffect(() => {
    const portrait = window.matchMedia(PORTRAIT_QUERY).matches;
    [1, 2].forEach((step) => {
      const next = slides[(index + step) % total];
      const s = heroSources(next.image, next.hires);
      const img = new Image();
      img.sizes = "100vw";
      img.srcset = portrait ? s.mobileSet : s.desktopSet;
      img.src = portrait ? s.mobileSrc : s.desktopSrc;
    });
  }, [index, total]);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (tabHidden) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % total), SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, tabHidden, total]);

  const slide = slides[index];
  const src = heroSources(slide.image, slide.hires);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured wedding photographs"
      className="relative h-[100dvh] min-h-[480px] w-full overflow-hidden bg-black text-white"
    >
      <h1 className="sr-only">Radhika Wedding Films: Wedding Photography and Cinematography</h1>

      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.3 : FADE_DURATION_S / 2, ease: "easeInOut" }}
        >
          <picture>
            <source media={PORTRAIT_QUERY} srcSet={src.mobileSet} sizes="100vw" />
            <img
              src={src.desktopSrc}
              srcSet={src.desktopSet}
              sizes="100vw"
              alt={slide.alt}
              draggable={false}
              decoding="async"
              style={{ objectPosition: slide.position ?? "50% 50%" }}
              className="h-full w-full object-cover"
            />
          </picture>
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 [background:linear-gradient(to_top,rgba(0,0,0,0.55),transparent_26%),linear-gradient(to_bottom,rgba(0,0,0,0.3),transparent_16%)]" />

      <div className="pointer-events-none absolute inset-x-0 bottom-[16%] z-10 px-5 text-center md:bottom-[14%]" aria-live="off">
        <AnimatePresence mode="wait">
          {slide.quote && (
            <motion.p
              key={slide.id}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
              transition={{ duration: 1, delay: reduce ? 0 : 3, ease }}
              className="mx-auto max-w-[94vw] font-serif text-[clamp(1.02rem,3.9vw,1.85rem)] font-light italic leading-snug tracking-wide text-white [text-shadow:0_1px_16px_rgba(0,0,0,0.6)]"
            >
              {slide.quote}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
