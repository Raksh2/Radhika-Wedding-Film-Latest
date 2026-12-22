import type { ReactNode } from "react";
import { business } from "../data/websiteContent";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const icons: Record<string, ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...stroke}>
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" {...stroke}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" />
    </svg>
  ),
};

const items = [
  { label: "Facebook", href: business.social.facebook },
  { label: "Instagram", href: business.social.instagram },
  { label: "YouTube", href: business.social.youtube },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center ${className}`}>
      {items.map((s, i) => (
        <li key={s.label} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-4 h-px w-8 bg-current opacity-30" />}
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="opacity-70 transition-opacity duration-300 hover:opacity-100"
          >
            {icons[s.label]}
          </a>
        </li>
      ))}
    </ul>
  );
}
