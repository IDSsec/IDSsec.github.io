import type { Project } from "@/lib/types";
import { ArrowUpRight } from "./Icons";
import MediaSlot from "./MediaSlot";

interface Props {
  project: Project;
  /** Put the picture on the right instead of the left (used to alternate rows). */
  reverse?: boolean;
  /** Smaller card for grids: picture on top, text below. */
  compact?: boolean;
  /** Text for the picture slot when the project has no image yet. */
  placeholder?: string;
}

/** A project or highlighted piece of research: picture beside (or above) the write-up. */
export default function ProjectCard({ project, reverse = false, compact = false, placeholder = "Preview image · project figure" }: Props) {
  const members = project.team ?? [];
  const external = project.link?.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};
  // A venue-length tagline ("ICLR 2026") sits in the label line; a sentence gets a line of its own.
  const shortTagline = project.tagline.length <= 28;

  const picture = (
    <MediaSlot
      src={project.image}
      alt={`${project.name} figure`}
      placeholder={placeholder}
      position="top"
      fit={project.image?.startsWith("/images/papers/") ? "contain" : "cover"}
      className={`aspect-[16/9] w-full rounded-[22px] text-[14px] ${compact ? "" : "md:w-auto md:min-w-0 md:flex-[1.2]"}`}
    />
  );

  const text = (
    <div className={`flex min-w-0 flex-col items-start gap-2.5 ${compact ? "px-2 pb-2" : "md:flex-1"}`}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-primary-ink">
        {shortTagline ? `${project.area} · ${project.tagline}` : project.area}
      </p>
      <h3 className={compact ? "text-[22px] font-bold leading-[1.15] tracking-[-0.025em]" : "feature-title"}>{project.name}</h3>
      {!shortTagline && <p className="text-[16px] leading-[1.4] text-muted">{project.tagline}</p>}
      <p className="mt-1 text-[16px] leading-[1.6]">{project.description}</p>
      {members.length > 0 && <p className="text-[13px] text-muted">{members.join(", ")}</p>}
      <div className="mt-1.5 flex flex-wrap gap-2">
        {project.link && (
          <a href={project.link} className="lg-btn lg-btn-md" {...external}>
            Learn more
            <ArrowUpRight />
          </a>
        )}
        {project.paper && <a href={project.paper} className="lg-btn lg-btn-md" target="_blank" rel="noreferrer">Paper</a>}
        {project.code && <a href={project.code} className="lg-btn lg-btn-md" target="_blank" rel="noreferrer">Code</a>}
      </div>
      {project.funding && <p className="text-[12px] text-muted">{project.funding}</p>}
    </div>
  );

  if (compact) {
    return (
      <article className="lg flex flex-col gap-5 rounded-[32px] p-4">
        {picture}
        {text}
      </article>
    );
  }

  return (
    <article className={`lg flex flex-col gap-x-12 gap-y-6 rounded-[32px] p-6 md:items-center ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
      {picture}
      {text}
    </article>
  );
}
