import type { Person as DbPerson } from "@prisma/client";
import type { Person, PersonLinks, Role } from "@/lib/types";
import { prisma } from "./db";

export const ROLES: Role[] = ["professor", "postdoc", "phd", "ra", "master", "intern", "alumni"];

export function toPerson(p: DbPerson): Person {
  let interests: string[] = [];
  let links: PersonLinks = {};
  try { interests = JSON.parse(p.interests); } catch {}
  try { links = JSON.parse(p.links); } catch {}
  return {
    id: p.id,
    name: p.name,
    role: p.role as Role,
    title: p.title,
    photo: p.photo ?? undefined,
    interests,
    bio: p.bio ?? undefined,
    links,
    joined: p.joined?.toISOString().slice(0, 10),
  };
}

export async function listPeople(): Promise<Person[]> {
  const rows = await prisma.person.findMany({ // Members are listed by the date they joined the lab (earliest first); undated members go last.
    orderBy: [{ joined: { sort: "asc", nulls: "last" } }, { sortOrder: "asc" }, { createdAt: "asc" }] });
  return rows.map(toPerson);
}

/** Validate + normalise a request body into Prisma data. Throws Error with a message on bad input. */
export function parsePersonInput(body: unknown) {
  const b = (body ?? {}) as Record<string, unknown>;
  const name = String(b.name ?? "").trim();
  const role = String(b.role ?? "").trim();
  const title = String(b.title ?? "").trim();
  if (!name) throw new Error("Name is required");
  if (!ROLES.includes(role as Role)) throw new Error(`Role must be one of: ${ROLES.join(", ")}`);
  if (!title) throw new Error("Position/title is required");

  const interestsRaw = b.interests;
  const interests = Array.isArray(interestsRaw)
    ? interestsRaw.map(String)
    : String(interestsRaw ?? "").split(/[,;，；\n]/).map((s) => s.trim()).filter(Boolean);

  const linksRaw = (typeof b.links === "object" && b.links ? b.links : {}) as Record<string, unknown>;
  const links: PersonLinks = {};
  for (const k of ["homepage", "email", "scholar", "github", "linkedin", "twitter"] as const) {
    const v = String(linksRaw[k] ?? "").trim();
    if (v) links[k] = v;
  }

  const joinedStr = String(b.joined ?? "").trim();
  const joined = joinedStr ? new Date(joinedStr) : null;
  if (joined && Number.isNaN(joined.getTime())) throw new Error("Joined date is invalid");

  return {
    name,
    role,
    title,
    photo: String(b.photo ?? "").trim() || null,
    bio: String(b.bio ?? "").trim() || null,
    interests: JSON.stringify(interests),
    links: JSON.stringify(links),
    joined,
    sortOrder: Number(b.sortOrder ?? 0) || 0,
  };
}
