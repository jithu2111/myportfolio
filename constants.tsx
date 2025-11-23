import { Project } from './types';
import {
  Code2,
  Database,
  Globe,
  Cpu,
  Layers,
  Terminal
} from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Nebula Dashboard",
    category: "SaaS Platform",
    description: "A high-performance analytics dashboard for cloud infrastructure monitoring using real-time WebSockets.",
    image: "https://picsum.photos/800/600?random=1",
    tech: ["React", "TypeScript", "D3.js", "AWS"],
    link: "#"
  },
  {
    id: 2,
    title: "Echo Commerce",
    category: "E-Commerce",
    description: "Headless e-commerce solution with AI-driven product recommendations and instant checkout.",
    image: "https://picsum.photos/800/600?random=2",
    tech: ["Next.js", "Tailwind", "Stripe", "PostgreSQL"],
    link: "#"
  },
  {
    id: 3,
    title: "Vortex Chat",
    category: "Communication",
    description: "Secure, end-to-end encrypted messaging application with real-time translation capabilities.",
    image: "https://picsum.photos/800/600?random=3",
    tech: ["React Native", "Firebase", "WebRTC"],
    link: "#"
  }
];

export const SKILLS = [
  { name: "Frontend Architecture", icon: Layers },
  { name: "Full Stack Dev", icon: Globe },
  { name: "API Design", icon: Database },
  { name: "System Design", icon: Cpu },
  { name: "DevOps", icon: Terminal },
  { name: "Clean Code", icon: Code2 },
];

export const SYSTEM_INSTRUCTION = `
You are the AI assistant for Prajeeth Channa, a Senior Full Stack Developer.
Your name is "Prajeeth's Assistant".
Prajeeth is an expert in React, TypeScript, Node.js, and Cloud Architecture.
Key traits: Professional, witty, concise, and technically accurate.
Goals:
1. Explain the projects listed on the portfolio.
2. Discuss technical skills (React, Next.js, Gemini API, Tailwind).
3. Encourage visitors to get in touch for freelance or full-time roles.
Keep answers under 100 words unless asked for code.
`;