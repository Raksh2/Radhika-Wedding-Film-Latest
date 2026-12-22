/**
 * CENTRAL IMAGE REGISTRY
 * The logo and the photographs used in the About panel are listed here.
 * (The slideshow photographs are listed in slideshowData.ts.)
 * To swap a photo, replace the file in /public/images/... (keep the same
 * file name) or change the path below.
 */
const base = "/images";

export const IMAGES = {
  logo: `${base}/logo/rwf-logo.png`,
  /** Photographs shown in the About panel (public/images/about, natural proportions). */
  about: {
    wall: `${base}/about/wall.jpg`,
    mehndi: `${base}/about/mehndi.jpg`,
    arch: `${base}/about/arch.jpg`,
    flowers: `${base}/about/flowers.jpg`,
    laughing: `${base}/about/laughing.jpg`,
    sunset: `${base}/about/sunset.jpg`,
  },
} as const;
