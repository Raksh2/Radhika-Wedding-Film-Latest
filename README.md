# Radhika Wedding Film Website

A premium, photography-first React website for **Radhika Wedding Film**.

## Features

* Full-viewport automatic photo slideshow that fills desktop, tablet, iPad and mobile screens edge to edge, with no black or blurred borders. Every slide has a wide version for desktops and a tall version for phones, and the browser picks the sharpest file for each screen (see "Slideshow pictures" below).
* Single-line quotes on every other slide; each photograph fades out and the next fades in (4 second transition, 6 second cycle).
* Responsive navigation and slide-in About Us / Contact Us panels.
* Enquiry form with validation. Submitted fields are emailed to `radhikaweddingfilms@gmail.com` through FormSubmit's AJAX endpoint.
* The email endpoint can be replaced without changing source code by setting `VITE_INQUIRY_ENDPOINT` in the deployment environment. See `.env.example`.

## Run it

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Enquiry email setup

The inquiry form sends each enquiry to `radhikaweddingfilms@gmail.com` through **EmailJS**, using your own Gmail account as the sender (no backend, no custom domain, no DNS records). It needs a one-time setup in your EmailJS account:

1. Follow **`docs/EMAIL_SETUP.md`** (about 10 minutes): connect Gmail, create the template with `docs/emailjs-email-template.html`, copy three values.
2. Copy `.env.example` to `.env` and paste the three values (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`).
3. Restart `npm run dev` (or run `npm run build` again). When hosting, add the same three variables in your host's environment settings.

Until those values are set, the form shows a clear "not connected yet" message and nothing is sent. The guide also explains how to check that the emails reach the Inbox (SPF/DKIM/DMARC, a Gmail filter) and the free-plan limits.

## Slideshow pictures

Like professional photography sites, every slide has a version made for each kind of screen:

| Folder | Shape | Used on |
| --- | --- | --- |
| `public/images/hero/desktop/slide-01-1600.jpg`, `-2560.jpg`, `-3840.jpg` | wide 16:9 | desktops, laptops, 4K and Retina screens, landscape tablets |
| `public/images/hero/mobile/slide-01-828.jpg`, `-1242.jpg`, `-1620.jpg` | tall 9:16 | phones and portrait tablets |

The `-3840` and `-1620` files are the extra-sharp versions for 4K monitors and high-density phone screens. They only exist for photographs whose originals are large enough; those slides have `hires: true` in `src/data/slideshowData.ts`.

The picture always fills the screen. Each version is cropped from the original so the people stay in frame; your original photographs are never changed. The browser automatically chooses the right version and sharpness (`srcset`) for the screen, so it stays crisp on laptops, big monitors and high-density phone screens.

**Replace a picture:** overwrite its files (same names).
**Add a slide:** make the four files (wide 1600 x 900 and 2560 x 1440 (and 3840 x 2160 if the original is large enough); tall 828 x 1472 and 1242 x 2208 (and 1620 x 2880), people near the middle, JPG quality about 90), save them as `slide-20-...` in the two folders, then add `{ id: "s20", image: "slide-20", hires: true, alt: "...", quote: "..." }` (leave out `hires` if you did not make the largest sizes) to the `slides` list in `src/data/slideshowData.ts`.
Quotes, timing, and `position` (which part stays in view on very wide screens) are also in that file.
Photographs in the About panel are in `public/images/about/` (shown whole, any shape).

## Project structure

* `src/components/HeroSlideshow.tsx` — responsive full-bleed slideshow.
* `src/components/InquiryForm.tsx` — validation and submission UI.
* `src/services/inquiryService.ts` — EmailJS email delivery (no backend).
* `docs/EMAIL_SETUP.md` and `docs/emailjs-email-template.html` — email setup guide and template.
* `public/images/hero/` — slideshow pictures (`desktop/` and `mobile/`).
* `public/images/about/` — About panel photographs.
* `src/data/slideshowData.ts` — slideshow pictures, quotes and timing.
* `src/data/websiteContent.ts` — contact details and editable site content.
