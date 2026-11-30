import type { Project } from "@/lib/types";

// Projects listed on the NUS IDS research projects page (https://ids.nus.edu.sg/research-projects.html).
// Titles, descriptions, images and links follow the IDS page.
export const projects: Project[] = [
  {
    id: "agentic-vapt",
    name: "Agentic VAPT",
    tagline: "Empower Vulnerability Assessment and Penetration Testing using Agentic AI",
    description:
      "To develop an autonomous, AI-driven platform that streamlines the entire penetration testing process, standardizing security assessments and enhancing national cybersecurity capabilities.",
    status: "highlight",
    area: "AI for Security",
    team: ["See-Kiong Ng (PI)"],
    link: "https://ids.nus.edu.sg/agentic-vapt.html",
    funding: "NUS IDS · SMU · Ensign InfoSecurity",
    image: "/images/projects/agentic-vapt.jpg",
  },
  {
    id: "safecodex",
    name: "SafeCodeX",
    tagline: "Security-Aware Code Generation with LLMs",
    description:
      "By utilizing Large Reasoning Models (LRM) to generate diverse vulnerability datasets and fine-tune models through preference learning, we aim to establish the standard for trustworthy, secure AI code generation.",
    status: "highlight",
    area: "AI for Security",
    team: ["See-Kiong Ng (PI)", "Tianyi Wu", "Mingzhe Du", "Yue Liu"],
    link: "https://ids.nus.edu.sg/safecodex.html",
    paper: "https://arxiv.org/abs/2602.07422",
    code: "https://github.com/AndrewWTY/SecCoderX",
    funding: "Google Academic Research Award",
    image: "/images/projects/safecodex.jpg",
  },
  {
    id: "collabml",
    name: "CollabML",
    tagline: "Toward Trustable Model-centric Sharing for Collaborative Machine Learning",
    description:
      "Collaborative machine learning is an appealing paradigm to build high-quality machine learning (ML) models by training on the data from many parties. However, concerns over trust and security have hindered the sharing of data between organizations.",
    status: "completed",
    area: "AI Security",
    link: "https://ids.nus.edu.sg/microsites/collabml/index.html",
    funding: "Completed Jun 2025",
    image: "/images/projects/collabml.jpg",
  },
];
