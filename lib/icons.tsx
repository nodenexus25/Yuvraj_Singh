import type { ComponentType, SVGProps } from "react";
import {
  siBurpsuite,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMongodb,
  siMysql,
  siN8n,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpencv,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siShopify,
  siTailwindcss,
  siTypescript,
  siWordpress,
  siX,
  type SimpleIcon,
} from "simple-icons";
import {
  Boxes,
  Brain,
  Bug,
  Database,
  Globe,
  KeyRound,
  Layers,
  Network,
  Radar,
  ScanText,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function fromSimpleIcon(icon: SimpleIcon): ComponentType<IconProps> {
  function BrandIcon({ size = 16, ...props }: IconProps) {
    return (
      <svg role="img" aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
        <path d={icon.path} />
      </svg>
    );
  }
  BrandIcon.displayName = `Brand(${icon.title})`;
  return BrandIcon;
}

function fromLucide(Icon: LucideIcon): ComponentType<IconProps> {
  function ConceptIcon({ size = 16, ...props }: IconProps) {
    return <Icon size={size} strokeWidth={1.75} aria-hidden="true" {...(props as object)} />;
  }
  ConceptIcon.displayName = `Concept(${Icon.displayName ?? "icon"})`;
  return ConceptIcon;
}

/** LinkedIn's mark is no longer in Simple Icons; this is a plain "in" glyph drawn for this site. */
export function LinkedInIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76v5.59h-4v-4.96c0-1.18-.02-2.7-1.7-2.7-1.7 0-1.96 1.28-1.96 2.61v5.05h-4v-11Z" />
    </svg>
  );
}

export const GitHubIcon = fromSimpleIcon(siGithub);
export const XIcon = fromSimpleIcon(siX);

const registry: Record<string, ComponentType<IconProps>> = {
  typescript: fromSimpleIcon(siTypescript),
  javascript: fromSimpleIcon(siJavascript),
  python: fromSimpleIcon(siPython),
  java: fromSimpleIcon(siOpenjdk),
  react: fromSimpleIcon(siReact),
  nextjs: fromSimpleIcon(siNextdotjs),
  tailwind: fromSimpleIcon(siTailwindcss),
  html5: fromSimpleIcon(siHtml5),
  css: fromSimpleIcon(siCss),
  nodejs: fromSimpleIcon(siNodedotjs),
  nestjs: fromSimpleIcon(siNestjs),
  express: fromSimpleIcon(siExpress),
  fastapi: fromSimpleIcon(siFastapi),
  prisma: fromSimpleIcon(siPrisma),
  postgresql: fromSimpleIcon(siPostgresql),
  mysql: fromSimpleIcon(siMysql),
  mongodb: fromSimpleIcon(siMongodb),
  redis: fromSimpleIcon(siRedis),
  firebase: fromSimpleIcon(siFirebase),
  opencv: fromSimpleIcon(siOpencv),
  n8n: fromSimpleIcon(siN8n),
  flutter: fromSimpleIcon(siFlutter),
  shopify: fromSimpleIcon(siShopify),
  wordpress: fromSimpleIcon(siWordpress),
  docker: fromSimpleIcon(siDocker),
  githubactions: fromSimpleIcon(siGithubactions),
  git: fromSimpleIcon(siGit),
  linux: fromSimpleIcon(siLinux),
  jwt: fromSimpleIcon(siJsonwebtokens),
  burpsuite: fromSimpleIcon(siBurpsuite),
  github: GitHubIcon,
  database: fromLucide(Database),
  api: fromLucide(Network),
  boxes: fromLucide(Boxes),
  sparkles: fromLucide(Sparkles),
  scan: fromLucide(ScanText),
  brain: fromLucide(Brain),
  workflow: fromLucide(Workflow),
  key: fromLucide(KeyRound),
  shield: fromLucide(Shield),
  shieldAlert: fromLucide(ShieldAlert),
  shieldCheck: fromLucide(ShieldCheck),
  bug: fromLucide(Bug),
  terminal: fromLucide(Terminal),
  radar: fromLucide(Radar),
  globe: fromLucide(Globe),
  layers: fromLucide(Layers),
  server: fromLucide(Server),
  cart: fromLucide(ShoppingCart),
};

function FallbackIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  );
}

export function hasIcon(key: string): boolean {
  return key in registry;
}

export function Icon({ name, ...props }: IconProps & { name: string }) {
  const Component = registry[name] ?? FallbackIcon;
  return <Component {...props} />;
}
