import type { ResearchDirection } from "@/lib/types";

// Research directions (kept in sync with about.md).
export const directions: ResearchDirection[] = [
  {
    id: "ai-security",
    name: "AI Security",
    tagline: "Securing AI Systems",
    summary: "Attacks, defenses and evaluation for generative models, LLMs, agents and embodied AI.",
    topics: [
      "Generative AI Safety & Security",
      "Machine Unlearning",
      "Facial & Biometric Security",
      "LLM & Multimodal Model Attacks & Defenses",
      "LLM Guardrails, Alignment & Deception",
      "Code Generation Model Security",
      "AI Agent & Multi-Agent System Security",
      "World Model Security",
      "Embodied AI Security",
      "Agent Memory Attacks and Defenses",
      "3D Recognition & Generation Security",
      "GUI Agent Security",
      "AI Model Testing & Evaluation",
    ],
  },
  {
    id: "ai-for-security",
    name: "AI for Security",
    tagline: "AI-Powered Cybersecurity",
    summary: "LLMs and agents that find, assess, repair and detect real-world security threats.",
    topics: [
      "Agentic Penetration Testing",
      "Automated Vulnerability Discovery, Reproduction & Assessment",
      "Automated Vulnerability Repair & Secure Code Generation",
      "LLM-Driven Vulnerability Triage",
      "Intelligent Threat & Anomaly Detection (Graph, Time-Series & Medical)",
      "AI-Generated Content & Misinformation Detection",
      "LLM-Driven DDoS Detection",
      "AI-Driven Binary Analysis",
      "AI-Driven Log Analysis",
    ],
  },
];
