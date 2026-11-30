import type { Metadata } from "next";
import PersonCard from "@/components/PersonCard";
import { peopleSections } from "@/data/people";
import { listPeople } from "@/lib/people";

export const metadata: Metadata = { title: "People" };
// Static: rendered at build (GitHub Pages export); /api/people revalidates it after admin edits.

export default async function PeoplePage() {
  const people = await listPeople();
  const inSection = (roles: string[]) => roles.flatMap((r) => people.filter((p) => p.role === r));

  return (
    <div className="lg-wrap pt-[72px]">
      <h1 className="page-title">People</h1>
      <p className="mt-4 max-w-[680px] text-[20px] leading-[1.35] text-muted">The researchers behind the group.</p>

      <nav aria-label="Sections" className="mt-7 flex flex-wrap gap-1.5">
        {peopleSections.map((s) => inSection(s.roles).length > 0 && (
          <a key={s.id} href={`#${s.id}`} className="lg-btn px-[15px] py-2 text-[13px] font-medium">{s.label}</a>
        ))}
      </nav>

      {people.length === 0 && <p className="mt-16 text-muted">No members have been added yet.</p>}

      {peopleSections.map((section) => {
        const list = inSection(section.roles);
        if (list.length === 0) return null;
        const large = section.id === "professor";
        return (
          <section key={section.id} id={section.id} className="scroll-mt-28 pt-[72px]">
            <h2 className="text-[30px] font-semibold tracking-[-0.03em]">{section.label}</h2>
            {large ? (
              <div className="mt-6 grid gap-6">
                {list.map((p) => <PersonCard key={p.id} person={p} large />)}
              </div>
            ) : (
              // One glass panel per section; the members inside are plain tiles, so a long list stays light to render.
              <div className="lg lg-still mt-6 grid gap-1 rounded-[32px] p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => <PersonCard key={p.id} person={p} />)}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
