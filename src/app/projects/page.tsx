import type { Metadata } from "next";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { directions } from "@/data/research";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const highlight = projects.filter((p) => p.status === "highlight");
  const ongoing = projects.filter((p) => p.status === "ongoing");
  const completed = projects.filter((p) => p.status === "completed");

  return (
    <>
      <section className="lg-wrap pt-[72px]">
        <h1 className="page-title">Projects</h1>
        <p className="mt-4 max-w-[680px] text-[20px] leading-[1.35] text-muted">
          Our research projects at the NUS Institute of Data Science — what we are building and why.
        </p>
      </section>

      <Section eyebrow="Research directions" title="Two directions, one mission." subtitle="We secure AI systems, and we put AI to work for cybersecurity.">
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          {directions.map((d, i) => (
            <div key={d.id} className="lg rounded-[32px] px-7 pb-8 pt-9 sm:px-9 sm:pt-10">
              <p className="eyebrow">Direction {i + 1}</p>
              <h3 className="mt-2 text-[34px] font-bold leading-[1.05] tracking-[-0.045em] sm:text-[40px]">{d.name}</h3>
              <p className="mt-2.5 text-[16px] font-semibold">{d.tagline}</p>
              <p className="mt-2 text-[16px] leading-[1.5] text-muted">{d.summary}</p>
              <ul className="mt-6 flex flex-col">
                {d.topics.map((t) => (
                  <li key={t} className="flex items-baseline gap-3.5 border-t border-line-soft px-1 py-[11px] text-[15px] leading-[1.4]">
                    {/* The dot only tells the two lists apart; the card title names the direction. */}
                    <span aria-hidden className={`h-2 w-2 shrink-0 -translate-y-px rounded-full ${i === 0 ? "bg-ink" : "bg-glow"}`} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section spacious eyebrow="Highlights" title="Highlighted research">
        <div className="flex flex-col gap-7">
          {highlight.map((p, i) => <ProjectCard key={p.id} project={p} reverse={i % 2 === 1} />)}
        </div>
      </Section>

      {ongoing.length > 0 && (
        <Section spacious eyebrow="In progress" title="Ongoing projects">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ongoing.map((p) => <ProjectCard key={p.id} project={p} compact />)}
          </div>
        </Section>
      )}

      {completed.length > 0 && (
        <Section spacious eyebrow="Completed" title="Completed projects">
          <div className="flex flex-col gap-7">
            {completed.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </Section>
      )}
    </>
  );
}
