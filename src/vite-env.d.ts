/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ROUTER?: "memory";
  /** EmailJS identifiers (public, safe in the browser). See docs/EMAIL_SETUP.md */
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
}
