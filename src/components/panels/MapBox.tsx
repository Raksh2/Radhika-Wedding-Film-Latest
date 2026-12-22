import { ExternalLink, Navigation } from "lucide-react";
import { business } from "../../data/websiteContent";

/** The online chat preview cannot embed Google Maps, so it shows a stand-in card instead. */
const showLiveMap = Boolean(business.mapEmbedUrl) && import.meta.env.VITE_ROUTER !== "memory";

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${business.coordinates.lat},${business.coordinates.lng}`;

/**
 * Google Maps box. With `mapEmbedUrl` set (see data/websiteContent.ts) it shows the real Google map
 * with the place card (name, "Open in Maps", directions), exactly like Google's "Embed a map".
 */
export default function MapBox() {
  return (
    <div className="relative aspect-[4/3] min-h-[300px] w-full overflow-hidden border border-white/20 bg-[#e5e3df]">
      {showLiveMap ? (
        <iframe
          title={`${business.name} location on Google Maps`}
          src={business.mapEmbedUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-70 [background:repeating-linear-gradient(0deg,transparent_0_46px,rgba(255,255,255,0.7)_46px_48px),repeating-linear-gradient(90deg,transparent_0_62px,rgba(255,255,255,0.7)_62px_64px),linear-gradient(135deg,#dfe8d6,#e9e4d8_55%,#cfe3ee)]"
          />
          <div className="absolute left-3 top-3 w-[78%] max-w-[300px] bg-white p-4 text-left text-[#202124] shadow-lg sm:left-4 sm:top-4">
            <p className="font-sans text-base font-medium leading-snug">{business.address}</p>
            <p className="mt-1 text-[0.8rem] leading-snug text-[#5f6368]">{business.name}</p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#1a73e8] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1765cc]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open in Maps
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions"
                className="flex h-10 w-10 items-center justify-center rounded bg-[#f1f3f4] text-[#1a73e8] hover:bg-[#e3e6e8]"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
          <span className="absolute bottom-2 right-3 text-[0.62rem] text-[#5f6368]">Live Google Map appears on the real website</span>
        </>
      )}
    </div>
  );
}
