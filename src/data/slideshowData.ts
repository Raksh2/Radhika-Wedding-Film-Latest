/**
 * HOME PAGE HERO SLIDESHOW: photographs and quotes.
 * Edit this file to change, reorder, add or remove slides.
 * No React component needs to be touched.
 *
 *  image : the slide's file name WITHOUT ending, for example "slide-01".
 *          Each slide has a version prepared for each kind of screen, exactly like a
 *          professional photography site:
 *            public/images/hero/desktop/slide-01-1600.jpg, -2560.jpg and -3840.jpg  (wide 16:9, desktops and laptops)
 *            public/images/hero/mobile/slide-01-828.jpg, -1242.jpg and -1620.jpg    (tall 9:16, phones and portrait tablets)
 *          (-3840 and -1620 only exist for photographs with large originals: set hires: true for those.)
 *          The browser automatically picks the right version AND the right sharpness for
 *          the screen, and the picture always fills the screen edge to edge.
 *  position : optional, e.g. "50% 10%" keeps the top of the picture (heads) in view on very wide screens
 *  quote : optional single-line quote shown over that photograph. Quotes are placed
 *          on every OTHER slide (1, 3, 5 ...). Leave `quote` out and the slide shows
 *          only the photograph. Keep quotes short (about 45 characters) so they stay
 *          on one line on phones.
 */
export interface Slide {
  id: string;
  image: string;
  alt: string;
  quote?: string;
  /** true when extra-large files (desktop 3840 px, phone 1620 px) exist for this slide: used by 4K / Retina screens */
  hires?: boolean;
  /** Optional: which part of the picture stays visible when a screen is wider than 16:9 (CSS object-position). Default is the centre. */
  position?: string;
}

/**
 * Timing for each photograph (one full cycle = 6 seconds):
 *   about 2 seconds clearly visible, then a 4 second transition:
 *   the photograph fades out smoothly (2 s), then the next one fades in (2 s).
 * The two photographs never overlap, so there is no flicker or "double image".
 */
export const SLIDE_INTERVAL_MS = 6000;
/** Length of the whole transition between two photographs (seconds): half fading out, half fading in. */
export const FADE_DURATION_S = 4;

/** Screens that are taller than they are wide (phones, portrait tablets) get the tall version. */
export const PORTRAIT_QUERY = "(max-aspect-ratio: 1/1)";

const dir = "/images/hero";

/**
 * File lists for one slide. The online chat preview uses smaller files, so it only lists one size.
 * (Normal builds list two sizes and the browser chooses the best one for the screen.)
 */
export function heroSources(image: string, hires = false) {
  const preview = import.meta.env.VITE_ROUTER === "memory";
  // Preview only: pictures are embedded in the page instead of loaded from files.
  const embedded = (window as unknown as { __PREVIEW__?: Record<string, string> }).__PREVIEW__;
  const file = (u: string) => (preview && embedded?.[u]) || u;
  const desktop = preview
    ? [{ src: file(`${dir}/desktop/${image}-1600.jpg`), w: 1600 }]
    : [
        { src: `${dir}/desktop/${image}-1600.jpg`, w: 1600 },
        { src: `${dir}/desktop/${image}-2560.jpg`, w: 2560 },
        ...(hires ? [{ src: `${dir}/desktop/${image}-3840.jpg`, w: 3840 }] : []),
      ];
  const mobile = preview
    ? [{ src: file(`${dir}/mobile/${image}-828.jpg`), w: 828 }]
    : [
        { src: `${dir}/mobile/${image}-828.jpg`, w: 828 },
        { src: `${dir}/mobile/${image}-1242.jpg`, w: 1242 },
        ...(hires ? [{ src: `${dir}/mobile/${image}-1620.jpg`, w: 1620 }] : []),
      ];
  const set = (l: { src: string; w: number }[]) => l.map((x) => `${x.src} ${x.w}w`).join(", ");
  return { desktopSet: set(desktop), desktopSrc: desktop[Math.min(1, desktop.length - 1)].src, mobileSet: set(mobile), mobileSrc: mobile[Math.min(1, mobile.length - 1)].src };
}

export const slides: Slide[] = [
  { id: "s01", image: "slide-01", hires: true, position: "50% 8%", alt: "Groom and bride sharing a joyful namaste during the wedding ceremony", quote: "Two hearts, one promise, a lifetime ahead." },
  { id: "s02", image: "slide-02", alt: "Close portrait of a bride's eyes glowing through red and green light" },
  { id: "s03", image: "slide-03", hires: true, alt: "Illuminated dome mandap at night with a golden Nandi statue", quote: "Where tradition glows in golden light." },
  { id: "s04", image: "slide-04", hires: true, position: "50% 30%", alt: "Smiling couple standing close in soft golden light" },
  { id: "s05", image: "slide-05", hires: true, alt: "Couple silhouetted against a glowing golden sunset framed by trees", quote: "Love, written in the colours of the sunset." },
  { id: "s06", image: "slide-06", alt: "Couple in colourful outfits against a carved pink wall with bougainvillea" },
  { id: "s07", image: "slide-07", alt: "Black and white portrait of a bride beside her reflection", quote: "Grace, reflected in a quiet moment." },
  { id: "s08", image: "slide-08", hires: true, alt: "Couple embracing under a carved stone arch lit in purple at night" },
  { id: "s09", image: "slide-09", alt: "Aerial night view of a grand wedding venue with a lit dome and curved pathways", quote: "A celebration as grand as your love." },
  { id: "s10", image: "slide-10", position: "50% 22%", alt: "Couple admiring the bride's mehndi hands" },
  { id: "s11", image: "slide-11", hires: true, alt: "Bride in a red lehenga standing in a dramatic stone courtyard with doves", quote: "Like a scene from a timeless love story." },
  { id: "s12", image: "slide-12", hires: true, alt: "Couple sharing a quiet moment among pink bougainvillea flowers" },
  { id: "s13", image: "slide-13", alt: "Groom smiling beside a ceremonial setup while the bride appears in a mirror", quote: "The shy smile that says it all." },
  { id: "s14", image: "slide-14", alt: "Couple framed in a circular glass lens effect" },
  { id: "s15", image: "slide-15", hires: true, alt: "Groom stepping out of a flower-decorated doorway as dhol players perform", quote: "The beat of the dhol, the start of forever." },
  { id: "s16", image: "slide-16", hires: true, alt: "Black and white portrait of a laughing bride with the groom beside her" },
  { id: "s17", image: "slide-17", hires: true, alt: "Bride in profile smiling through wooden slats, wearing gold jewellery", quote: "Her smile, the most beautiful jewel of the day." },
  { id: "s18", image: "slide-18", hires: true, alt: "Couple dancing at dusk beside a giant pink rose and sculpted arches" },
  { id: "s19", image: "slide-19", hires: true, alt: "Bride and groom with dancers in golden outfits during a celebration" },
];
