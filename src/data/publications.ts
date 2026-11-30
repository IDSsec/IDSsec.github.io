import { readFileSync } from "node:fs";
import path from "node:path";
import type { Publication } from "@/lib/types";

// Publications are read from public/paper.bib (server-side only).
// Entries whose journal mentions arXiv (or @misc / @unpublished) are treated as preprints.
// Add `highlight={true}` to an entry to show it under "Selected papers"; otherwise the
// most recent published papers are shown there.
// Add `image={/images/papers/<file>}` to give an entry a preview figure; without it a placeholder is shown.

const BIB_PATH = path.join(process.cwd(), "public", "paper.bib");

function clean(s: string) {
  return s
    .replace(/\\&/g, "&")
    .replace(/\\(['"`^~])\{?(\w)\}?/g, "$2")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** "Liu*, Renyang" → "Renyang Liu*" */
function formatAuthor(a: string) {
  const [last, first] = a.split(",").map((s) => s.trim());
  return first ? `${first} ${last}` : last;
}

/** Read `{...}` (with nested braces) or `"..."` starting at s[i]; returns [value, nextIndex]. */
function readValue(s: string, i: number): [string, number] {
  if (s[i] === '"') {
    const end = s.indexOf('"', i + 1);
    return [s.slice(i + 1, end), end + 1];
  }
  if (s[i] === "{") {
    let depth = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === "{") depth++;
      else if (s[j] === "}" && --depth === 0) return [s.slice(i + 1, j), j + 1];
    }
  }
  const m = /^[^,}\s]+/.exec(s.slice(i));
  return [m ? m[0] : "", i + (m ? m[0].length : 0)];
}

function parseEntry(raw: string): Publication | null {
  const head = /^@(\w+)\s*\{\s*([^,\s]+)\s*,/.exec(raw);
  if (!head) return null;
  const kind = head[1].toLowerCase();
  const fields: Record<string, string> = {};
  let i = head[0].length;
  const fieldRe = /\s*(\w+)\s*=\s*/y;
  while (i < raw.length) {
    fieldRe.lastIndex = i;
    const m = fieldRe.exec(raw);
    if (!m) break;
    const [value, next] = readValue(raw, fieldRe.lastIndex);
    fields[m[1].toLowerCase()] = value;
    i = next;
    while (i < raw.length && /[\s,]/.test(raw[i])) i++;
  }

  const journal = clean(fields.journal ?? "");
  const arxiv = /arxiv[:\s]*(\d{4}\.\d{4,5})/i.exec(journal + " " + (fields.eprint ?? ""));
  const preprint = kind === "misc" || kind === "unpublished" || /arxiv/i.test(journal);
  const type: Publication["type"] = preprint ? "preprint" : kind === "article" ? "journal" : "conference";

  return {
    id: head[2],
    title: clean(fields.title ?? ""),
    authors: clean(fields.author ?? "").split(/\s+and\s+/).map(formatAuthor),
    venue: preprint ? "arXiv preprint" : clean(fields.booktitle ?? fields.journal ?? fields.publisher ?? ""),
    year: Number(fields.year) || 0,
    type,
    highlight: /^(true|yes|1)$/i.test(fields.highlight ?? ""),
    pdf: fields.pdf || fields.url || (arxiv ? `https://arxiv.org/abs/${arxiv[1]}` : undefined),
    code: fields.code || undefined,
    image: fields.image || undefined,
    bibtex: raw
      .split("\n")
      .filter((l) => !/^\s*(highlight|code|pdf|image)\s*=/i.test(l))
      .join("\n"),
  };
}

/** Parse public/paper.bib; re-read on every call so edits show up without a restart. */
export function getPublications(): Publication[] {
  const text = readFileSync(BIB_PATH, "utf8");
  return text
    .split(/\n(?=\s*@)/)
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.startsWith("@"))
    .map(parseEntry)
    .filter((p): p is Publication => p !== null);
}

/** Papers flagged `highlight`, or the most recent published ones if none are flagged. */
export function highlightedPublications(limit?: number) {
  const publications = getPublications();
  const flagged = publications.filter((p) => p.highlight);
  const list = flagged.length > 0 ? flagged : publications.filter((p) => p.type !== "preprint").sort((a, b) => b.year - a.year);
  return limit ? list.slice(0, limit) : list;
}
