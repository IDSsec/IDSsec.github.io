import type { Project } from "@/lib/types";

// Flagship work shown under "Highlighted research" on the home page.
export const highlights: Project[] = [
  {
    id: "igmu-ccs25",
    name: "Rethinking Machine Unlearning in Image Generation Models",
    tagline: "ACM CCS 2025",
    description:
      "A systematic look at how image generation models forget: a task taxonomy, an evaluation framework and a dataset for judging whether unlearning really removes harmful or protected concepts.",
    status: "highlight",
    area: "AI Security",
    link: "https://arxiv.org/abs/2506.02761",
    image: "/images/papers/liu2025rethinking.webp",
  },
  {
    id: "recall-iclr26",
    name: "Image Can Bring Your Memory Back",
    tagline: "ICLR 2026",
    description:
      "A multi-modal guided attack showing that a single adversarial image, together with the prompt, can make unlearned image generation models regenerate the concepts they were meant to forget.",
    status: "highlight",
    area: "AI Security",
    link: "https://arxiv.org/abs/2507.07139",
    image: "/images/papers/liu2026image.webp",
  },
];
