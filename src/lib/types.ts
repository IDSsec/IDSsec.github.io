// Shared data types. The backend/database (module 2 & 3) should return these shapes.

export type Role =
  | "professor"
  | "postdoc"
  | "phd"
  | "master"
  | "ra"
  | "intern"
  | "alumni";

export interface PersonLinks {
  homepage?: string;
  email?: string;
  scholar?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface Person {
  id: string;
  name: string;
  role: Role;
  title: string; // e.g. "Associate Professor", "PhD Student (2023–)"
  photo?: string; // URL; falls back to initials when missing
  interests: string[]; // research directions
  bio?: string;
  links: PersonLinks;
  joined?: string; // ISO date
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string; // e.g. "IEEE S&P"
  year: number;
  type: "conference" | "journal" | "workshop" | "preprint";
  highlight?: boolean;
  award?: string;
  tags?: string[];
  pdf?: string;
  code?: string;
  bibtex?: string;
  abstract?: string;
  image?: string; // preview figure, e.g. /images/papers/<id>.png
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: "highlight" | "ongoing" | "completed";
  area: string; // maps to a research direction
  team?: string[]; // display names
  link?: string;
  paper?: string; // paper URL
  code?: string; // code repository URL
  funding?: string;
  image?: string; // /images/projects/...
}

export interface NewsItem {
  id: string;
  date: string; // ISO date
  text: string;
  link?: string;
}

export interface ResearchDirection {
  id: string;
  name: string;
  tagline: string; // e.g. "Securing AI Systems"
  summary: string;
  topics: string[];
}
