import Link from "next/link";
import Section from "@/components/Section";
import NewsList from "@/components/NewsList";
import ProjectCard from "@/components/ProjectCard";
import { PublicationItem } from "@/components/PublicationList";
import { ArrowUpRight } from "@/components/Icons";
import { news } from "@/data/news";
import { highlights } from "@/data/highlights";
import { highlightedPublications } from "@/data/publications";

export default function Home() {
  const papers = highlightedPublications(3);

  return (
    <>
      <h1 className="sr-only">IDSec · Institute of Data Science, National University of Singapore</h1>

      {/* Intro: the IDSec name graphic beside the group description */}
      <section className="lg-wrap pt-14">
        <div className="flex flex-col items-center gap-x-16 gap-y-9 md:flex-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/idsec-acronym.webp"
            alt="IDSec: Institute of Data Science Security"
            width={828}
            height={679}
            className="on-light h-auto w-full max-w-[440px] md:min-w-0 md:flex-1"
          />
          <div className="lg rounded-[32px] px-7 py-9 sm:px-10 sm:py-11 md:min-w-0 md:flex-[1.5]">
            <h2 className="section-title">About the group</h2>
            <p className="lead mt-3">We make AI systems trustworthy, and put AI to work for cybersecurity.</p>
            <div className="mt-6 flex flex-col gap-[18px] text-[17px] leading-[1.6]">
              <p>
                IDSec is part of the Institute of Data Science at the National University of Singapore.
                Our research follows two complementary directions: <strong>AI Security</strong>, securing generative models,
                LLMs, agents and embodied AI; and <strong>AI for Security</strong>, using AI to strengthen cybersecurity.
              </p>
              <p>
                We study attacks and defenses for machine unlearning, multimodal models and AI agents, and build LLM-powered
                agents for penetration testing, vulnerability discovery and repair, and threat and anomaly detection. Our work
                appears at top-tier venues such as CCS, NeurIPS, ICLR, ICML, ACL and AAAI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Research overview figure */}
      <section className="lg-wrap pt-[72px]">
        <div className="lg lg-still rounded-[32px] px-5 py-6 sm:px-9 sm:py-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/idsec-research-loop.webp"
            alt="IDSec research overview. AI Security, securing AI systems: generative AI, multimodal AI, agents, embodied AI, alignment and unlearning. AI for Security, AI-powered cybersecurity: vulnerability discovery, penetration testing, automated repair, threat detection, anomaly detection and binary analysis."
            width={1599}
            height={725}
            loading="lazy"
            className="on-light block h-auto w-full"
          />
        </div>
      </section>

      {/* News */}
      <section id="news" className="lg-wrap scroll-mt-28 pt-[72px]">
        <div className="lg lg-still flex flex-col gap-y-6 rounded-[32px] px-5 py-9 sm:px-10 sm:py-11">
          <div>
            <p className="eyebrow">Updates</p>
            <h2 className="section-title mt-2">News</h2>
          </div>
          <div className="-mx-4 min-w-0">
            <NewsList items={news} />
          </div>
        </div>
      </section>

      {/* Highlighted research */}
      <Section id="research" spacious eyebrow="Research" title="Highlighted research" subtitle="Is unlearning in image generation models as reliable as it looks?">
        <div className="flex flex-col gap-7">
          {highlights.map((p, i) => (
            <ProjectCard key={p.id} project={p} reverse={i % 2 === 1} placeholder="Preview image · teaser figure of the paper" />
          ))}
        </div>
      </Section>

      {/* Selected papers */}
      <section className="lg-wrap flex flex-col gap-x-14 gap-y-6 pt-24 md:flex-row">
        <div className="flex flex-col items-start md:flex-1">
          <p className="eyebrow">Publications</p>
          <h2 className="section-title mt-2">Selected papers</h2>
          <Link href="/publications" className="lg-btn lg-btn-md mt-[18px]">
            Browse all publications
            <ArrowUpRight />
          </Link>
        </div>
        <ul className="flex min-w-0 flex-col gap-3.5 md:flex-[2]">
          {papers.map((p) => <PublicationItem key={p.id} pub={p} figure="right" card />)}
        </ul>
      </section>
    </>
  );
}
