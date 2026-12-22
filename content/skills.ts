import type { SkillGroup } from "@/lib/schemas";

// Icon keys resolve in lib/icons.tsx. Brand names use Simple Icons; concepts use Lucide.
export const skills = [
  {
    label: "Languages",
    items: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Prisma", icon: "prisma" },
      { name: "REST APIs", icon: "api" },
      { name: "Microservices", icon: "boxes" },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "LLM integration", icon: "sparkles" },
      { name: "OCR", icon: "scan" },
      { name: "OpenCV", icon: "opencv" },
      { name: "DistilBERT", icon: "brain" },
      { name: "n8n", icon: "n8n" },
    ],
  },
  {
    label: "Mobile and commerce",
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Shopify", icon: "shopify" },
      { name: "WordPress", icon: "wordpress" },
    ],
  },
  {
    label: "DevOps",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "CI/CD", icon: "workflow" },
      { name: "Git", icon: "git" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    label: "Security",
    items: [
      { name: "JWT", icon: "jwt" },
      { name: "OAuth", icon: "key" },
      { name: "RBAC", icon: "shield" },
      { name: "OWASP Top 10", icon: "shieldAlert" },
      { name: "Penetration testing", icon: "bug" },
      { name: "Burp Suite", icon: "burpsuite" },
      { name: "Metasploitable", icon: "terminal" },
      { name: "FortiSIEM", icon: "radar" },
    ],
  },
] satisfies SkillGroup[];
