import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { MotionProvider } from "@/components/motion/motion-provider";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SocialRail } from "@/components/layout/social-rail";
import { getContent, getSections } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  const title = `${site.name} | Full-stack Software Developer`;
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl() }],
    creator: site.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: site.name,
      title,
      description: site.description,
    },
    twitter: { card: "summary_large_image", title, description: site.description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1116" },
  ],
  colorScheme: "light dark",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const sections = getSections(content);
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>
            <a
              href="#main"
              className="sr-only z-[60] rounded-md bg-surface px-4 py-3 font-mono text-sm text-accent shadow-card focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <div className="page-backdrop" aria-hidden="true" />
            <CursorGlow />
            <Header sections={sections} />
            <SocialRail site={content.site} />
            <main id="main" tabIndex={-1} className="mx-auto max-w-[1000px] px-5 outline-none sm:px-8">
              {children}
            </main>
            <Footer site={content.site} />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
