import type { Metadata } from "next";
import PublicationList from "@/components/PublicationList";
import { getPublications } from "@/data/publications";

export const metadata: Metadata = { title: "Publications" };

export default function PublicationsPage() {
  const publications = getPublications();
  return (
    <div className="lg-wrap pt-[72px]">
      <h1 className="page-title">Publications</h1>
      <p className="mb-10 mt-4 max-w-[680px] text-[20px] leading-[1.35] text-muted">
        Use the search box to filter by title, author, venue, year or topic.
      </p>
      <PublicationList pubs={publications} />
    </div>
  );
}
