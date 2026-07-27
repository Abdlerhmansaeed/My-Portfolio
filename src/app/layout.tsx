import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdelrhman Saeed Ali | Flutter Developer",
  description:
    "Flutter developer specializing in Clean Architecture, Cubit/Bloc, Firebase, and scalable mobile apps.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Abdelrhman Saeed Ali | Flutter Developer",
    description:
      "Flutter developer specializing in Clean Architecture, Cubit/Bloc, Firebase, and scalable mobile apps.",
    url: "https://example.com",
    siteName: "Abdelrhman Saeed Ali",
    images: [
      {
        url: "https://dummyimage.com/1200x630/0f172a/ffffff&text=Abdelrhman+Saeed+Ali",
        width: 1200,
        height: 630,
        alt: "Abdelrhman Saeed Ali portfolio hero",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelrhman Saeed Ali | Flutter Developer",
    description:
      "Flutter developer specializing in Clean Architecture, Cubit/Bloc, Firebase, and scalable mobile apps.",
    images: ["https://dummyimage.com/1200x630/0f172a/ffffff&text=Abdelrhman+Saeed+Ali"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-body text-foreground`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="relative isolate min-h-screen overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute right-10 top-1/3 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
              <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-white/8 blur-3xl" />
            </div>
            <div className="relative z-10">{children}</div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
