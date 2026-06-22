import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { CommandPalette } from "@/components/site/command-palette";
import { KeyboardShortcutsDialog } from "@/components/site/keyboard-shortcuts-dialog";
import { OnboardingTour } from "@/components/site/onboarding-tour";
import { WhatsNewSheet } from "@/components/site/whats-new-sheet";
import { CursorGlow } from "@/components/site/cursor-glow";
import { SideNavRail } from "@/components/site/side-nav-rail";
import { ReadingProgress } from "@/components/site/reading-progress";
import { ScrollMiniMap } from "@/components/site/scroll-minimap";
import { profile } from "@/lib/portfolio-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.bioShort,
  keywords: [
    "Data Analyst",
    "Phân tích dữ liệu",
    "Power BI",
    "SQL",
    "Python",
    "Tableau",
    "Data Visualization",
    "Business Intelligence",
    profile.name,
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.bioShort,
    url: "https://portfolio.dataviz.dev",
    siteName: `${profile.name} Portfolio`,
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.bioShort,
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.bioShort,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  sameAs: [profile.social.github, profile.social.linkedin, profile.social.twitter],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <CommandPalette />
          <KeyboardShortcutsDialog />
          <OnboardingTour />
          <WhatsNewSheet />
          <CursorGlow />
          <SideNavRail />
          <ReadingProgress />
          <ScrollMiniMap />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
