import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://trinextechnologies.com",
  ),
  title: {
    default: "Trinex Technologies | QA Engineering & Test Automation",
    template: "%s | Trinex Technologies",
  },
  description:
    "Trinex Technologies provides professional QA strategy, software testing and test automation services for international software teams.",
  openGraph: {
    title: "Trinex Technologies | QA Engineering & Test Automation",
    description:
      "Specialist QA engineering, software testing and test automation services.",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Trinex Technologies",
              description:
                "Specialist Quality Assurance, software testing and test automation studio.",
              url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trinextechnologies.com",
            }),
          }}
        />
        <SiteHeader />
        <main id="main-content" className="min-h-[70vh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
