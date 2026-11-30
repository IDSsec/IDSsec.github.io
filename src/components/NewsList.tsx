import type { NewsItem } from "@/lib/types";

function fmt(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export default function NewsList({ items, limit }: { items: NewsItem[]; limit?: number }) {
  const list = limit ? items.slice(0, limit) : items;
  return (
    <ul className="flex flex-col gap-0.5">
      {list.map((n) => (
        <li key={n.id} className="lg-row grid grid-cols-1 items-baseline gap-x-5 gap-y-1 px-4 py-3.5 sm:grid-cols-[116px_minmax(0,1fr)]">
          <time dateTime={n.date} className="text-[13px] text-muted">{fmt(n.date)}</time>
          <p className="text-[15px] leading-[1.55]">
            {n.link ? <a href={n.link} className="underline decoration-line underline-offset-4 hover:decoration-ink">{n.text}</a> : n.text}
          </p>
        </li>
      ))}
    </ul>
  );
}
