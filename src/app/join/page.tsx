import type { Metadata } from "next";
import Section from "@/components/Section";
import { ArrowUpRight } from "@/components/Icons";

export const metadata: Metadata = { title: "Join Us" };

const openings = [
  {
    role: "PhD Students",
    desc: "Apply to the NUS PhD in Data Science (via ISEP) or a PhD at the NUS School of Computing (our PI is also a SoC professor), and mention our group.",
    ctas: [
      { label: "NUS PhD in Data Science", href: "https://isep.nus.edu.sg/nus-phd-data-science/" },
      { label: "NUS SoC PhD", href: "https://www.comp.nus.edu.sg/programmes/pg/" },
    ],
  },
  {
    role: "Research Fellows",
    desc: "For PhD holders whose research fits our directions, such as AI Security and AI for Security.",
    ctas: [{ label: "Email your CV", href: "mailto:ids@nus.edu.sg?subject=Research%20Fellow%20application" }],
  },
  {
    role: "Research Assistants",
    desc: "Full-time RA positions for graduates who want research experience before a PhD.",
    ctas: [{ label: "Email your CV", href: "mailto:ids@nus.edu.sg?subject=RA%20application" }],
  },
  {
    role: "Visiting Students / Interns",
    desc: "CSC-funded or self-funded visiting students, and interns currently enrolled in a bachelor's, master's or PhD programme.",
    ctas: [{ label: "Email your CV", href: "mailto:ids@nus.edu.sg?subject=Visiting%20student%20%2F%20internship%20application" }],
  },
];

const steps = [
  "A short email with the position in the subject line and one paragraph about why our group.",
  "Your CV, including a link to your GitHub or any open-source work.",
  "Transcripts (students) or your two most representative papers (research fellows).",
  "Names of two referees.",
];

export default function JoinPage() {
  return (
    <>
      <section className="lg-wrap pt-[72px]">
        <h1 className="page-title">Join us.</h1>
      </section>

      <Section eyebrow="Openings" title="Open positions">
        <div className="grid gap-6 md:grid-cols-2">
          {openings.map((o) => (
            <div key={o.role} className="lg flex min-h-[230px] flex-col items-start gap-3 rounded-[32px] p-9">
              <h3 className="feature-title">{o.role}</h3>
              {o.desc && <p className="text-[16px] leading-[1.6]">{o.desc}</p>}
              <div className="mt-auto flex flex-wrap gap-3">
                {o.ctas.map((c) => (
                  <a
                    key={c.href}
                    href={c.href}
                    className="lg-btn lg-btn-md"
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {c.label}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="lg-wrap pt-[72px]">
        <div className="lg lg-still flex flex-col gap-x-14 gap-y-5 rounded-[32px] px-6 py-9 sm:px-10 sm:py-11 md:flex-row">
          <div className="md:flex-1">
            <p className="eyebrow">How to apply</p>
            <h2 className="section-title mt-2">What to send</h2>
          </div>
          <div className="flex min-w-0 flex-col items-start md:flex-[2]">
            <ol className="w-full">
              {steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 border-t border-line-soft py-3.5">
                  <span aria-hidden className="inline-flex h-[30px] w-[30px] shrink-0 translate-y-1 items-center justify-center rounded-full bg-ink text-[14px] font-semibold text-paper">
                    {i + 1}
                  </span>
                  <span className="text-[17px] leading-[1.6]">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 max-w-[640px] text-[15px] leading-[1.6] text-muted">
              We read every application but can only reply to shortlisted candidates. Applications for PhD positions
              must also be submitted through the official NUS portal.
            </p>
            <a href="mailto:ids@nus.edu.sg" className="lg-btn is-cta mt-6 px-[22px] py-3 text-[16px]">ids@nus.edu.sg</a>
          </div>
        </div>
      </section>
    </>
  );
}
