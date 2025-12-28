export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  link: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}

export interface Skill {
  name: string;
  icon: any; // Lucide icon type
}

export interface TechStackItem {
  name: string;
  logo: string;
}

export interface TechStackCategory {
  category: string;
  items: TechStackItem[];
}