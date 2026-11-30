/**
 * Seed the member table from prisma/members.json (generated from the lab's
 * member-information sheet). Re-running updates existing rows by id.
 * Photos: if public/images/people/<id>.(jpg|jpeg|png|webp) exists it is linked automatically.
 */
import { PrismaClient } from "@prisma/client";
import { existsSync } from "node:fs";
import path from "node:path";
import members from "./members.json";

const prisma = new PrismaClient();

function photoFor(id: string) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (existsSync(path.join(process.cwd(), "public", "images", "people", `${id}.${ext}`))) return `/images/people/${id}.${ext}`;
  }
  return null;
}

async function main() {
  for (const m of members) {
    const data = {
      name: m.name,
      role: m.role,
      title: m.title,
      photo: photoFor(m.id),
      bio: m.bio ?? null,
      interests: JSON.stringify(m.interests),
      links: JSON.stringify(m.links),
      joined: m.joined ? new Date(m.joined) : null,
      sortOrder: m.sortOrder,
    };
    await prisma.person.upsert({ where: { id: m.id }, update: data, create: { id: m.id, ...data } });
  }
  console.log(`Seeded ${members.length} members`);
}

main().finally(() => prisma.$disconnect());
