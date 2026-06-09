/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  role?: string;
  teamSize?: number;
  environment: string;
  languages: string[];
  description: string;
  extendedDescription: string;
  keyFeatures: string[];
  metrics?: string;
  category: "AI & CV" | "Web Dev";
  liveUrl?: string;
  githubUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  session: string;
  score: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "AI & Tools" | "Soft Skills";
  level: number; // 0 to 100
  yearsOfExp?: string;
  iconName: string;
}

export interface Achievement {
  title: string;
  category: "Academic" | "Certification" | "Co-curricular";
  issuer: string;
  date?: string;
  valueText: string;
  description: string;
}
