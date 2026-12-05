export type Profile = {
  name: string
  first: string
  last: string
  role: string
  tagline: string
  coordinates: string
  place: string
  neighbourhood: string
  email: string
  github: string
  linkedin?: string
  status: string
  portrait: string
}

export const profile: Profile = {
  name: "Aaryan Shrestha",
  first: "Aaryan",
  last: "Shrestha",
  role: "Full Stack Developer",
  tagline: "web applications · APIs · data dashboards",
  coordinates: "27°43′N 85°19′E",
  place: "Kathmandu",
  neighbourhood: "Kapan, Baluwakhani",
  email: "aryanshrestha0307@gmail.com",
  github: "https://github.com/AryanShrest",
  status: "Available for freelance & full-time work",
  portrait: "/images/aaryan-profile.png",
}

export const intro =
  "Full stack developer based in Kathmandu. I build web applications end to end — from database schema and API design to the interface people actually use — with a bias for clean code, fast load times and honest defaults."

export const about = [
  "With over 3 years of experience in full stack development, I specialize in creating scalable web applications using modern technologies. My expertise spans across frontend frameworks like React and Vue.js, backend technologies including Node.js and Python, and database management with PostgreSQL and MongoDB.",
  "I have a strong background in software engineering principles, having worked on projects ranging from e-commerce platforms to data visualization dashboards. I'm passionate about clean code, test-driven development, and creating intuitive user experiences.",
  "Currently focused on cloud technologies and DevOps practices, I enjoy mentoring junior developers and contributing to open-source projects. I believe in continuous learning and staying updated with the latest industry trends and best practices.",
]

export type Project = {
  n: string
  title: string
  kind: string
  summary: string
  stack: string[]
  image?: string
  imageAlt?: string
  download?: string
  builtWith?: { name: string; url: string }[]
  repo?: string
  demo?: string
}

export const work: Project[] = [
  {
    n: "01",
    title: "nepXpress",
    kind: "Courier Management System",
    summary:
      "Desktop courier operations system developed in Java with MySQL as the backend, and the user interface implemented in Java Swing within NetBeans IDE.",
    stack: ["Java", "MySQL", "Java Swing"],
    repo: "https://github.com/AryanShrest/nepXpress-Courier-Management-System",
    image: "/work/nepxpress-logo.png",
    imageAlt: "nepXpress Delivery logo",
  },
  {
    n: "02",
    title: "Task Management API",
    kind: "REST service",
    summary:
      "RESTful API for task management built with Spring Boot. Includes user management, project organization, and real-time notifications.",
    stack: ["Java", "Spring Boot", "MySQL", "JWT", "WebSocket"],
    image: "/task-management-interface.png",
    imageAlt: "Task management interface with project boards",
  },
  {
    n: "03",
    title: "GharBato",
    kind: "Android property listings app",
    summary:
      "Native Android app for browsing rental and sale properties across Nepal. Map-based search over an interactive map view, listing detail pages, and a submission flow backed by an admin queue for pending listings and reported properties. Built in Kotlin with a Firebase backend and server-side Cloud Functions.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "MapLibre GL", "Cloud Functions"],
    repo: "https://github.com/ManjilDadaa/GharBato",
    image: "/work/gharbato-logo.png",
    imageAlt: "GharBato logo",
    download: "https://github.com/AryanShrest/portfolio/releases/download/gharbato-v1.2.9/gharbato.apk",
    builtWith: [{ name: "Manjil Basnet", url: "https://manjilbasnet.com.np/" }],
  },
]

export const toolkit = [
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript"],
  },
  {
    group: "Frameworks",
    items: ["Django", "Flask", "Spring Boot", "React", "Next.js"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    group: "Tooling",
    items: ["Git", "Docker", "AWS", "Linux", "REST APIs"],
  },
]

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
]

export type ExperienceEntry = {
  company: string
  role: string
  url: string
  period: string
}

export const experience: ExperienceEntry[] = [
  {
    company: "CoreCraft Technologies",
    role: "AI Engineer",
    url: "https://www.corecraftnepal.com/",
    period: "Present",
  },
  {
    company: "Fipi Creatives",
    role: "Data Analyst Intern",
    url: "https://fipicreatives.com/",
    period: "3 months",
  },
]

export type EducationEntry = {
  qualification: string
  institution: string
}

export const education: EducationEntry[] = [
  {
    qualification: "Higher Secondary Education (+2 NEB)",
    institution: "St. Lawrence College",
  },
  {
    qualification: "Secondary Education",
    institution: "Valley Public High School",
  },
]
