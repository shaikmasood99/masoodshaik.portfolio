/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Education, Skill, Achievement } from "./types";

export const projectsData: Project[] = [
  {
    id: "smart-parking",
    title: "AI-Based Smart Parking Detection System",
    environment: "Windows",
    languages: ["Python", "OpenCV", "YOLOv8", "Computer Vision"],
    description: "Real-time automated parking slot occupancy monitoring system using computer vision object detection.",
    extendedDescription: "Designed and built a smart vision solution capable of checking slot vacancies from live video feeds. Implemented highly tuned YOLOv8 multi-class detection with OpenCV-driven region definitions to map each space, displaying instant status changes on terminal consoles and visual feeds with confidence filtration.",
    keyFeatures: [
      "Real-time object detection with YOLOv8 networks",
      "Dynamic ROI masking for custom empty/occupied parking spaces",
      "Confidence threshold tuning to avoid false readings in bad weather",
      "Dynamic live counts feed and visual telemetry dashboard"
    ],
    metrics: "94.2% detection precision in varied daylight conditions",
    category: "AI & CV"
  },
  {
    id: "coaching-web",
    title: "Coaching Institute Educational Hub",
    role: "Developer",
    teamSize: 2,
    environment: "Windows",
    languages: ["HTML", "CSS", "Vanilla JS"],
    description: "A professional informational and scheduling web application developed to enhance online academic visibility.",
    extendedDescription: "Designed an interactive dashboard allowing prospective students and parents to evaluate coaching courses (including complex pipelines like IIT-JEE, NEET, and SSC), locate scheduling tables, browse tutor directory lists, and inquire directly via modern web inquiries.",
    keyFeatures: [
      "Rigid mobile-first fluid layout using CSS variables",
      "Interactive course category directories and filtered grids",
      "Dynamic batch schedules viewer panel with instant contact widgets",
      "Direct action inquiry forms with client-side verification"
    ],
    metrics: "100% responsive fluid mobile score & instant page load",
    category: "Web Dev"
  }
];

export const educationData: Education[] = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence)",
    institution: "Madanapalle Institute of Technology & Science (MITS)",
    location: "Kadiri Road, Madanapalle, Andhra Pradesh",
    session: "2023 - 2027",
    score: "7.3 CGPA",
    highlights: [
      "Specializing in Software Systems and Machine Learning architectures",
      "Active participant in technical workshops and innovation bootcamps",
      "Trained in high-efficiency data structures and relational query engines"
    ]
  },
  {
    degree: "Intermediate / Higher Secondary (MPC)",
    institution: "Cn Raju College",
    location: "Rayachoti, Andhra Pradesh",
    session: "2021 - 2023",
    score: "81 %",
    highlights: [
      "Core modules in Physics, Mathematics, and Chemistry",
      "Active roles in student leadership and science exhibition exhibits"
    ]
  },
  {
    degree: "Matriculation (Secondary School)",
    institution: "Sri Chaitanya School",
    location: "Kadapa, Andhra Pradesh",
    session: "2020 - 2021",
    score: "100%",
    highlights: [
      "Distinguished academic excellence with perfect score record",
      "Winner in regional computational thinking contests"
    ]
  }
];

export const skillsData: Skill[] = [
  // Frontend
  { name: "HTML5", category: "Frontend", level: 90, iconName: "html" },
  { name: "CSS3 / TailwindCSS", category: "Frontend", level: 85, iconName: "css" },
  { name: "JavaScript", category: "Frontend", level: 80, iconName: "javascript" },
  { name: "React System", category: "Frontend", level: 75, iconName: "react" },
  
  // Backend
  { name: "Python", category: "Backend", level: 85, iconName: "python" },
  { name: "C Programming", category: "Backend", level: 80, iconName: "c" },
  { name: "MySQL queries", category: "Backend", level: 78, iconName: "mysql" },

  // AI & Tools
  { name: "OpenCV", category: "AI & Tools", level: 80, iconName: "opencv" },
  { name: "YOLOv8 & Vision", category: "AI & Tools", level: 78, iconName: "yolo" },
  { name: "Git & Versioning", category: "AI & Tools", level: 80, iconName: "git" },
  { name: "Windows Env", category: "AI & Tools", level: 85, iconName: "windows" },

  // Soft Skills
  { name: "Team Leadership", category: "Soft Skills", level: 88, iconName: "leader" },
  { name: "Decision Making", category: "Soft Skills", level: 85, iconName: "decision" },
  { name: "Management System", category: "Soft Skills", level: 82, iconName: "mgmt" },
  { name: "Speaking & Writing", category: "Soft Skills", level: 86, iconName: "speech" }
];

export const achievementsData: Achievement[] = [
  {
    title: "Gold Medal in Incubation & Entrepreneurship",
    category: "Academic",
    issuer: "Entrepreneurship & Incubation Cell",
    valueText: "Gold Achievement",
    description: "Awarded supreme gold recognition for displaying deep understanding of startup incubation steps, pitch methods, and MVP deployment rules."
  },
  {
    title: "NASSCOM Certificate in Artificial Intelligence",
    category: "Certification",
    issuer: "NASSCOM Futureskills Prime",
    valueText: "Certified AI Architect",
    description: "Rigorous certification covering standard deep learning layers, regression workflows, vision modeling, and ethically grounded AI rules."
  },
  {
    title: "Front-End Developer Internship SAREDUFY",
    category: "Certification",
    issuer: "SAREDUFY Pvt Ltd.",
    date: "8 Weeks",
    valueText: "Industrial Internship",
    description: "Completed full 8-week production workflow internship learning high-performance front-end module building, layouts, and responsive components."
  },
  {
    title: "Qualified in State EAPCET Exam",
    category: "Academic",
    issuer: "APSCHE Examination Board",
    valueText: "Top Ranker",
    description: "Qualified AP EAPCET with solid rankings reflecting analytical, algebraic, and scientific conceptual understanding."
  },
  {
    title: "Winners of Ashv-2025 E-Sports Tournament",
    category: "Co-curricular",
    issuer: "Ashv Inter-collegiate Sports Festival",
    valueText: "1st Place (Champions)",
    description: "Showcased high coordination, fast reaction velocities, and tactical team management during competitive play."
  }
];
