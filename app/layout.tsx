import type { Metadata, Viewport } from "next";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/funnel-sans";
import "@fontsource/ibm-plex-mono/400";
import "./globals.css";
import { person } from "@/content/site";

export const metadata: Metadata = {
  title: `${person.name}, full-stack developer in Nairobi`,
  description: person.intro,
  openGraph: {
    title: `${person.name}, full-stack developer`,
    description: person.intro,
    images: [person.photo],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fbfcfc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.fullName,
    jobTitle: "Full-stack developer",
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    sameAs: person.socials.map((s) => s.href),
  };
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
