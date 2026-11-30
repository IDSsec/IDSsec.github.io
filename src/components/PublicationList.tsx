"use client";

import { useMemo, useState } from "react";
import type { Publication } from "@/lib/types";
import { SearchIcon } from "./Icons";
import MediaSlot from "./MediaSlot";

function BibButton({ bib }: { bib: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <>
      <button type="button" className="lg-btn lg-btn-sm" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        BIB
      </button>
      {open && (
        <div className="mt-2 w-full min-w-0 basis-full">
          <div className="relative overflow-x-auto rounded-2xl bg-[var(--media-fill)] p-4 font-mono text-[12px] font-normal leading-relaxed">
            <pre>{bib}</pre>
            <button
              type="button"
              className="lg-btn lg-btn-sm absolute right-2 top-2"
              onClick={async () => {
                await navigator.clipboard.writeText(bib);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

interface ItemProps {
  pub: Publication;
  /** Which side the preview figure sits on (wide screens). */
  figure?: "left" | "right";
  /** Render as a free-standing glass card instead of a row inside a panel. */
  card?: boolean;
}

/** One paper: preview figure, title, authors, venue · year, and its links. */
export function PublicationItem({ pub, figure = "left", card = false }: ItemProps) {
  const shell = card ? "lg rounded-[24px] py-[18px] pl-[26px] pr-[18px]" : "lg-row px-4 py-3.5";
  const order = figure === "left" ? "sm:flex-row" : "sm:flex-row-reverse";
  return (
    <li className={`${shell} flex flex-col gap-x-6 gap-y-3.5 sm:items-center ${order}`}>
      <MediaSlot
        src={pub.image}
        alt={`Figure from “${pub.title}”`}
        placeholder="Paper figure"
        fit="contain"
        className="aspect-[16/10] w-full shrink-0 rounded-2xl text-[12px] sm:w-[200px]"
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-[5px]">
        <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.01em]">{pub.title}</h3>
        <p className="text-[14px] leading-[1.45] text-muted">{pub.authors.join(", ")}</p>
        <p className="text-[14px]">
          <span className="font-semibold">{pub.venue}</span> · {pub.year}
          {pub.award && (
            <span className="ml-2 rounded-full bg-[color-mix(in_oklab,var(--accent)_30%,transparent)] px-2 py-0.5 text-[11px] font-semibold">{pub.award}</span>
          )}
        </p>
        <div className="mt-1 flex w-full flex-wrap items-center gap-1.5">
          {pub.pdf && <a href={pub.pdf} className="lg-btn lg-btn-sm" target="_blank" rel="noreferrer">PDF</a>}
          {pub.bibtex && <BibButton bib={pub.bibtex} />}
          {pub.code && <a href={pub.code} className="lg-btn lg-btn-sm" target="_blank" rel="noreferrer">Code</a>}
          {pub.tags?.map((t) => (
            <span key={t} className="text-[11px] text-muted">#{t}</span>
          ))}
        </div>
      </div>
    </li>
  );
}

const views = ["all", "published", "preprints"] as const;
type View = (typeof views)[number];

export default function PublicationList({ pubs }: { pubs: Publication[] }) {
  const [q, setQ] = useState("");
  const [view, setView] = useState<View>("all");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return pubs
      .filter((p) => {
        if (!s) return true;
        const hay = [p.title, p.authors.join(" "), p.venue, String(p.year), ...(p.tags ?? [])].join(" ").toLowerCase();
        return s.split(/\s+/).every((w) => hay.includes(w));
      })
      .sort((a, b) => b.year - a.year);
  }, [pubs, q]);

  const sections = [
    { id: "published", label: "Published", items: filtered.filter((p) => p.type !== "preprint") },
    { id: "preprints", label: "Preprints", items: filtered.filter((p) => p.type === "preprint") },
  ].filter((sec) => (view === "all" || view === sec.id) && sec.items.length > 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="lg lg-still flex h-[52px] min-w-0 flex-[1_1_360px] items-center gap-3 rounded-full px-[22px]">
          <SearchIcon />
          <span className="sr-only">Search publications</span>
          <input
            id="publication-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, author, venue, year or tag"
            className="h-full min-w-0 flex-1 border-none bg-transparent text-[15px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
          />
        </label>
        <div role="group" aria-label="Show" className="lg lg-still flex gap-0.5 rounded-full p-[5px]">
          {views.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={view === t}
              onClick={() => setView(t)}
              className={`lg-btn px-[18px] py-[9px] text-[14px] capitalize ${view === t ? "is-active font-medium" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {sections.length === 0 && <p className="mt-16 text-muted">No publications match “{q}”. Try a shorter search.</p>}

      {sections.map((sec, i) => {
        const years = Array.from(new Set(sec.items.map((p) => p.year))).sort((a, b) => b - a);
        return (
          <section key={sec.id} id={sec.id} className={`scroll-mt-28 ${i === 0 ? "mt-16" : "mt-[72px]"}`}>
            <h2 className="section-title">{sec.label}</h2>
            <div className="lg lg-still mt-6 flex flex-col gap-2 rounded-[32px] px-3 pb-3 pt-4 sm:px-5 sm:pt-5">
              {years.map((y) => (
                <div key={y} className="flex flex-col gap-x-6 gap-y-1 border-b border-line-soft py-2 last:border-b-0 sm:flex-row">
                  <h3 className="shrink-0 px-4 pt-3.5 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-muted sm:w-[88px] sm:px-0 sm:pl-4">{y}</h3>
                  <ul className="flex min-w-0 flex-1 flex-col gap-0.5">
                    {sec.items.filter((p) => p.year === y).map((p) => <PublicationItem key={p.id} pub={p} figure="left" />)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
