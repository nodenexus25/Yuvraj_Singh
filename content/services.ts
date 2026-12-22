import type { Service } from "@/lib/schemas";

export const services = [
  {
    title: "Web Development",
    body: "Fast, SEO-ready sites in React and Next.js, built to be easy for your team to update after launch.",
    icon: "globe",
  },
  {
    title: "SaaS and Custom Platforms",
    body: "Multi-tenant products, dashboards and portals, with tenant isolation and permissions designed in from day one.",
    icon: "layers",
  },
  {
    title: "APIs and Backend",
    body: "FastAPI, NestJS and PostgreSQL services with authentication, role-based access control and tests that cover them.",
    icon: "server",
  },
  {
    title: "E-commerce",
    body: "Shopify and custom storefronts that make products easy to find and checkout easy to finish.",
    icon: "cart",
  },
  {
    title: "AI Integration",
    body: "LLM features, document processing and workflow automation wired into the tools you already use.",
    icon: "sparkles",
  },
  {
    title: "Security Reviews",
    body: "OWASP-based testing of your web app, with a clear report of what to fix first and how.",
    icon: "shieldCheck",
  },
] satisfies Service[];
