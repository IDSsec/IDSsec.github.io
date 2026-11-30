import type { Person } from "@/lib/types";
import Avatar from "./Avatar";
import { LinkedInIcon, ScholarIcon, XIcon } from "./Icons";

const linkLabels: Record<string, string> = {
  scholar: "Google Scholar",
  linkedin: "LinkedIn",
  twitter: "X",
};

const linkIcons: Record<string, React.ReactNode> = {
  scholar: <ScholarIcon />,
  linkedin: <LinkedInIcon />,
  twitter: <XIcon />,
};

export default function PersonCard({ person, large = false }: { person: Person; large?: boolean }) {
  // Homepage is reached by clicking the name; email is not shown.
  const homepage = person.links.homepage;
  // Alumni titles look like "PhD (2025) · Now ML Scientist at X"; show the current position on its own line.
  const [role, now] = person.title.split(" · Now ");
  const links = Object.entries(person.links).filter(([k, v]) => v && k !== "homepage" && k !== "email" && k !== "github");

  const name = homepage ? (
    <a
      href={homepage}
      target="_blank"
      rel="noreferrer"
      className={`text-link ${large ? "underline decoration-glow decoration-2 underline-offset-[6px]" : "no-underline hover:underline hover:underline-offset-4"}`}
    >
      {person.name}
    </a>
  ) : (
    person.name
  );

  const linkRow = links.length > 0 && (
    <div className={`flex flex-wrap gap-1.5 ${large ? "mt-2" : "mt-2.5 justify-center"}`}>
      {links.map(([k, v]) => (
        <a key={k} href={v} target="_blank" rel="noreferrer" title={linkLabels[k] ?? k} aria-label={`${person.name} on ${linkLabels[k] ?? k}`} className="lg-btn lg-btn-icon">
          {linkIcons[k] ?? <span className="text-[11px] font-medium">{k}</span>}
        </a>
      ))}
    </div>
  );

  if (large) {
    return (
      <div className="lg flex flex-col gap-x-10 gap-y-7 rounded-[32px] p-9 sm:flex-row sm:items-center">
        <Avatar name={person.name} photo={person.photo} size={200} />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <h3 className="text-[32px] font-bold leading-[1.05] tracking-[-0.045em] sm:text-[40px]">{name}</h3>
          <p className="text-[17px] text-muted">{role}</p>
          {now && <p className="text-[15px] text-muted">Now {now}</p>}
          {person.bio && <p className="mt-2 text-[16px] leading-[1.6]">{person.bio}</p>}
          <p className="text-[15px] text-muted">{person.interests.join(" · ")}</p>
          {linkRow}
        </div>
      </div>
    );
  }

  return (
    <div className="lg-row flex flex-col items-center gap-1 rounded-[22px] px-[18px] pb-[22px] pt-[26px] text-center">
      <div className="mb-2.5">
        <Avatar name={person.name} photo={person.photo} size={124} />
      </div>
      <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{name}</h3>
      <p className="text-[13px] text-muted">{role}</p>
      {now && <p className="text-[13px] text-muted">Now {now}</p>}
      <p className="mt-1.5 text-[12px] leading-[1.5] text-muted">{person.interests.join(" · ")}</p>
      {linkRow}
    </div>
  );
}
