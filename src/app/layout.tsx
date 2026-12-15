import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { MotionProvider } from "../components/motion-provider";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { site } from "../data/content";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const description =
  "Mobile software engineer in Cairo. I build, ship and maintain production mobile apps end to end, Flutter on the client and Laravel or Java on the backend: a three-app delivery ecosystem, a food-delivery app with live tracking, ride-hailing, and open-source work in between.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdelrhman Saeed Ali — Mobile software engineer",
    template: "%s — Abdelrhman Saeed Ali",
  },
  description,
  applicationName: "Abdelrhman Saeed Ali",
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  keywords: [
    "Flutter developer",
    "Flutter engineer",
    "Mobile software engineer",
    "Full-stack mobile developer",
    "Laravel",
    "Dart",
    "Clean Architecture",
    "BLoC",
    "mobile apps",
    "Cairo",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: site.name,
    title: "Abdelrhman Saeed Ali — Mobile software engineer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelrhman Saeed Ali — Mobile software engineer",
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1222" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Mobile software engineer",
  email: `mailto:${site.email}`,
  telephone: site.phone,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "Flutter",
    "Dart",
    "Clean Architecture",
    "BLoC",
    "Firebase",
    "Mobile application development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${geistMono.variable} min-h-screen bg-paper text-ink antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionProvider>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
            />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
