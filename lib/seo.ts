// One place for the site's address. When the custom domain is ready, set
// NEXT_PUBLIC_SITE_URL in Netlify (Site settings > Environment variables),
// e.g. https://danielkemboi.dev, and redeploy: canonical links, the sitemap,
// robots.txt, share previews and structured data all follow it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dannykhan02.netlify.app").replace(/\/+$/, "");

export const SITE_TITLE = "Daniel Kemboi, full-stack developer in Nairobi, Kenya";
export const SITE_DESCRIPTION =
  "Full-stack developer in Nairobi, Kenya. React, TypeScript, Laravel and Python apps for document AI, ticketing, schools, hostels, bookings and M-Pesa payments.";

export const projectUrl = (slug: string) => `/work/${slug}/`;
