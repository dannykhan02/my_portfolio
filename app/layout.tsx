import type { Metadata, Viewport } from "next";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/funnel-sans";
import "@fontsource/ibm-plex-mono/400";
import "./globals.css";
import { person, projects, projectOrder, certifications } from "@/content/site";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, projectUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${person.name}` },
  description: SITE_DESCRIPTION,
  applicationName: person.name,
  authors: [{ name: person.fullName, url: SITE_URL }],
  creator: person.fullName,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: person.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_KE",
    firstName: "Daniel",
    lastName: "Kemboi",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Daniel Kemboi, full-stack developer in Nairobi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = { themeColor: "#fbfcfc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const featured = projectOrder()
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  // One linked graph: the site, the profile page, the person, and their work
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: person.name,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/og.png`,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: person.fullName,
        alternateName: person.name,
        url: `${SITE_URL}/`,
        jobTitle: "Full-stack developer",
        email: `mailto:${person.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
        knowsAbout: [...new Set(projects.flatMap((p) => p.stack))],
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.title,
          recognizedBy: { "@type": "Organization", name: c.issuer },
        })),
        sameAs: person.socials.map((s) => s.href),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#work`,
        name: "Projects",
        itemListElement: featured.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            "@id": `${SITE_URL}${projectUrl(p.slug)}#project`,
            url: `${SITE_URL}${projectUrl(p.slug)}`,
            name: p.title,
            description: p.summary,
            dateCreated: p.year,
            image: `${SITE_URL}${p.image}`,
            creator: { "@id": `${SITE_URL}/#person` },
            ...(p.live ? { sameAs: [p.live] } : {}),
          },
        })),
      },
    ],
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
