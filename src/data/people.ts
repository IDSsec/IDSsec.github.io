import type { Role } from "@/lib/types";

// Role order and labels. Member data lives in the database (see prisma/members.json).

export const roleOrder: Role[] = ["professor", "postdoc", "phd", "ra", "master", "intern", "alumni"];

export const roleLabels: Record<Role, string> = {
  professor: "Professor",
  postdoc: "Staff · Post-doctoral Fellows",
  phd: "Students · PhD",
  master: "Students · Master",
  ra: "Research Assistants",
  intern: "Interns & Visiting Students",
  alumni: "Alumni",
};

/** Sections on the public People page; a section can merge several roles. */
export const peopleSections: { id: string; label: string; roles: Role[] }[] = [
  { id: "professor", label: "Principal Investigator", roles: ["professor"] },
  { id: "staff", label: "Research Staff", roles: ["postdoc", "ra"] },
  { id: "students", label: "Students", roles: ["phd", "master"] },
  { id: "intern", label: "Interns & Visiting Students", roles: ["intern"] },
  { id: "alumni", label: "Alumni", roles: ["alumni"] },
];
