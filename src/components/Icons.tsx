import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

export const MenuIcon = (p: P) => (
  <svg width="26" height="26" strokeWidth="1.5" strokeLinecap="round" {...base} {...p}>
    <path d="M3 7h18M3 12h18M3 17h18" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg width="20" height="20" strokeWidth="1.5" strokeLinecap="round" {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg width="18" height="18" strokeWidth="1.5" strokeLinecap="round" {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const GlobeIcon = (p: P) => (
  <svg width="18" height="18" strokeWidth="1.4" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />
  </svg>
);

export const ChevronIcon = (p: P) => (
  <svg width="12" height="12" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg width="18" height="18" strokeWidth="1.6" {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const PlaneIcon = (p: P) => (
  <svg width="30" height="30" strokeWidth="1.4" {...base} {...p}>
    <path d="M2 16l20-6-2-3-7 2-5-6-2 1 3 6-5 1.5-2-2-2 .5 2 4z" />
    <path d="M3 21h18" />
  </svg>
);

export const SeaIcon = (p: P) => (
  <svg width="30" height="30" strokeWidth="1.4" {...base} {...p}>
    <path d="M2 17c2 0 2-1.5 4-1.5S8 17 10 17s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
    <path d="M2 21c2 0 2-1.5 4-1.5S8 21 10 21s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
    <circle cx="16" cy="7" r="3" />
  </svg>
);

export const CityIcon = (p: P) => (
  <svg width="30" height="30" strokeWidth="1.4" {...base} {...p}>
    <path d="M3 21h18" />
    <path d="M5 21V10h14v11" />
    <path d="M4 10l8-5 8 5" />
    <path d="M9 21v-7M12 21v-7M15 21v-7" />
  </svg>
);

export const MusicIcon = (p: P) => (
  <svg width="40" height="40" strokeWidth="1.3" {...base} {...p}>
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

export const GiftIcon = (p: P) => (
  <svg width="40" height="40" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" {...base} {...p}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
    <path d="M12 8v13" />
    <path d="M12 8c-1.5-3-5-4.5-6.2-2.6C4.8 7 7.5 8 12 8z" />
    <path d="M12 8c1.5-3 5-4.5 6.2-2.6C19.2 7 16.5 8 12 8z" />
  </svg>
);
