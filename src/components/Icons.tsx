const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Diagonal arrow that follows the label on "go somewhere" buttons. */
export function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function SearchIcon({ size = 17 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

export function ScholarIcon({ size = 17 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.8} {...stroke}>
      <path d="M2 9.5 12 4l10 5.5-10 5.5z" />
      <path d="M6 11.7V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.3M22 9.5v5" />
    </svg>
  );
}

export function LinkedInIcon({ size = 17 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.8} {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5c0-1.7 1.2-3 2.6-3s2.4 1 2.4 3V17" />
    </svg>
  );
}

export function XIcon({ size = 15 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}
