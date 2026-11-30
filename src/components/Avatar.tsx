interface Props {
  name: string;
  photo?: string;
  size?: number;
}

/** Round member photo; falls back to the person's initials on the placeholder fill. */
export default function Avatar({ name, photo, size = 112 }: Props) {
  const initials = name
    .replace(/^(Prof\.|Dr\.)\s*/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
  const ring = Math.max(3, Math.round(size / 50));

  if (photo && photo !== "#") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size, border: `${ring}px solid var(--paper)` }}
      />
    );
  }
  return (
    <div aria-hidden className="lg-media shrink-0 rounded-full font-semibold" style={{ width: size, height: size, fontSize: size / 3.2 }}>
      {initials}
    </div>
  );
}
