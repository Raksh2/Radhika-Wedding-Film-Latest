interface PhotoTileProps {
  src: string;
  alt: string;
  className?: string;
}

/** Photograph shown in full at its natural proportions; zooms slowly on hover. */
export default function PhotoTile({ src, alt, className = "" }: PhotoTileProps) {
  return (
    <div className={`group overflow-hidden bg-white/5 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="block h-auto w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
      />
    </div>
  );
}
