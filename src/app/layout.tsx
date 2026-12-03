import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { CommandPalette } from "@/components/command-palette";
import { ProjectDialog } from "@/components/project-dialog";
import { ShellProvider } from "@/components/shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mauritz.au"),
  title: {
    default: "Mauritz Erick",
    template: "%s · Mauritz Erick",
  },
  description:
    "Work, experiments, field notes and a living snapshot. Mauritz Erick, Melbourne.",
  openGraph: {
    title: "Mauritz Erick",
    description:
      "Work, experiments, field notes and a living snapshot. Mauritz Erick, Melbourne.",
    url: "/",
    siteName: "Mauritz Erick",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-background font-sans text-foreground">
        <ThemeProvider>
          <ShellProvider>
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:inline-flex focus:min-h-11 focus:items-center focus:bg-background focus:px-3 focus:text-foreground"
            >
              Skip to content
            </a>
            <div
              aria-hidden="true"
              className="blueprint-grid site-blueprint pointer-events-none fixed inset-0 z-0"
            />
            <div className="relative z-10 flex min-h-full flex-col">
              <SiteHeader />
              <main id="content" className="w-full flex-1 py-16 has-[.home]:py-0 has-[.sheet]:py-0">
                <div className="site-wrap has-[.home]:contents has-[.sheet]:contents">{children}</div>
              </main>
              <SiteFooter />
            </div>
            <CommandPalette />
            <ProjectDialog />
          </ShellProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
