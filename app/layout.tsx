import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: `${profile.name} · ${profile.role}`,
  description:
    "Full Stack Developer (React, Next.js, Node.js, TypeScript, PostgreSQL, MongoDB). Single-handedly built and shipped a multi-tenant HRMS and payroll platform used by 3 companies. Immediate joiner.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description:
      "Single-handedly built and shipped a production multi-tenant HRMS and payroll platform used by 3 companies.",
    url: profile.url,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mansi Dhokiya, Full Stack Developer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans text-[16px] leading-relaxed">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
