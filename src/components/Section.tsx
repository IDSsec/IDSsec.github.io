import type { ReactNode } from "react";

interface Props {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** Extra space above, used before the larger showcase sections. */
  spacious?: boolean;
  className?: string;
}

/** A page section: small label, title, optional lead, then the content. */
export default function Section({ id, eyebrow, title, subtitle, children, spacious = false, className = "" }: Props) {
  return (
    <section id={id} className={`lg-wrap scroll-mt-28 ${spacious ? "pt-24" : "pt-[72px]"} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${eyebrow ? "mt-2" : ""}`}>{title}</h2>
      {subtitle && <p className="lead mt-3 max-w-[640px]">{subtitle}</p>}
      <div className="mt-7">{children}</div>
    </section>
  );
}
