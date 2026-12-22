/**
 * WEBSITE CONTENT: business details and page text.
 * Update contact information, social links and copy here.
 * Placeholders are marked with [square brackets].
 */
import { IMAGES } from "./images";

export const business = {
  name: "Radhika Wedding Films",
  shortName: "RWF",
  tagline: "Wedding Photography & Cinematography",
  email: "radhikaweddingfilms@gmail.com",
  /** People to contact (shown in the Contact Us panel). */
  contacts: [
    { name: "Mr Rushi Mehta", display: "+91 79847 82232", href: "tel:+917984782232" },
    { name: "Mr Rajesh Patel", display: "+91 94264 30002", href: "tel:+919426430002" },
  ],
  /** Place name taken from the Google Maps link below. */
  address: "Royal Point",
  mapsUrl:
    "https://www.google.com/maps/place/Royal+point/data=!4m7!3m6!1s0x3959cb00243399fb:0xef135c3728834fc5!8m2!3d22.272325!4d70.77386!16s%2Fg%2F11xmv99p07!19sChIJ-5kzJADLWTkRxU-DKDdcE-8?authuser=0&hl=en&g_ep=EgoyMDI2MTIwMi4wIJJjKgBIAVAD&rclk=1",
  coordinates: { lat: 22.272325, lng: 70.77386 }, // taken from the Google Maps link above
  /**
   * Google Maps embed shown in the Contact panel (place card with "Open in Maps" and directions).
   * If the card does not appear, open the place on Google Maps, choose Share > Embed a map,
   * copy the link inside src="..." and paste it here.
   */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691!2d70.77386!3d22.272325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cb00243399fb%3A0xef135c3728834fc5!2sRoyal%20point!5e0!3m2!1sen!2sin!4v1733000000000!5m2!1sen!2sin" as string,
  // PLACEHOLDERS: these point to each platform's home page until Radhika Wedding
  // Films' real profile URLs are available. Replace them with the real profile links.
  // All three open in a new browser tab.
  social: {
    instagram: "https://www.instagram.com/radhikaweddingfilms/", // [replace with the real Instagram profile URL]
    facebook: "https://www.facebook.com/", // [replace with the real Facebook page URL]
    youtube: "https://www.youtube.com/@RadhikaStudioRajkot", // [replace with the real YouTube channel URL]
  },
} as const;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

/** About Us panel: the company introduction supplied by Radhika Wedding Films. */
export const aboutContent = {
  eyebrow: "About Us",
  title: "Radhika Wedding Films",
  tagline: "Capturing Emotions, Creating Memories Since 30 Years!",
  paragraphs: [
    "Welcome to Radhika Wedding Films, where every picture tells a beautiful story and every film captures an unforgettable emotion. With over 30 years of experience in the photography and cinematography industry, we have been dedicated to capturing life’s most precious moments with creativity, passion, and perfection.",
    "From grand wedding celebrations and traditional ceremonies to pre-wedding shoots, candid photography, cinematic wedding films, and special family moments, we believe every occasion deserves to be remembered forever.",
    "Our team combines years of experience, artistic vision, modern technology, and a personal touch to turn your special moments into timeless memories.",
    "For us, photography is not just about taking pictures; it’s about capturing genuine smiles, beautiful emotions, unforgettable traditions, and stories that you will cherish for generations.",
  ],
  promiseHeading: "Our Promise",
  promise: "To deliver exceptional quality, creative storytelling, and memories that last a lifetime.",
  closing: "Radhika Wedding Films – 30 Years of Trust, Thousands of Memories, One Passion: Capturing Your Beautiful Story.",
  services: [
    "Wedding Photography",
    "Wedding Cinematography",
    "Pre-Wedding Photography",
    "Engagement Photography",
    "Product Photography",
    "Commercial Photography & Videography",
  ],
  /** Photographs shown in the About panel (files from public/images/hero, see data/images.ts) */
  gallery: [
    { src: IMAGES.about.wall, alt: "Couple in colourful outfits against a carved pink wall" },
    { src: IMAGES.about.mehndi, alt: "Couple admiring the bride's mehndi hands" },
    { src: IMAGES.about.arch, alt: "Couple embracing under a carved stone arch at night" },
    { src: IMAGES.about.flowers, alt: "Couple among pink bougainvillea flowers" },
    { src: IMAGES.about.laughing, alt: "Black and white portrait of a laughing bride and groom" },
    { src: IMAGES.about.sunset, alt: "Couple silhouetted against a golden sunset" },
  ],
};

export const eventTypes = [
  "Wedding",
  "Pre-Wedding",
  "Engagement",
  "Haldi / Mehndi / Sangeet",
  "Product Shoot",
  "Commercial Shoot",
  "Other",
];
