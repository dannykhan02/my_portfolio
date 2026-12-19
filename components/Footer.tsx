import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconFileDownload,
  IconMail,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import { person } from "@/content/site";

type Item = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<{ size?: number; stroke?: number; "aria-hidden"?: boolean }>;
  external?: boolean;
  download?: boolean;
};

const social = Object.fromEntries(person.socials.map((s) => [s.label, s]));

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Contact",
    items: [
      { label: "Email", value: person.email, href: `mailto:${person.email}`, Icon: IconMail },
      { label: "WhatsApp", value: person.whatsappDisplay, href: `https://wa.me/${person.whatsapp}`, Icon: IconBrandWhatsapp, external: true },
    ],
  },
  {
    title: "Elsewhere",
    items: [
      { label: "GitHub", value: social.GitHub.handle, href: social.GitHub.href, Icon: IconBrandGithub, external: true },
      { label: "LinkedIn", value: social.LinkedIn.handle, href: social.LinkedIn.href, Icon: IconBrandLinkedin, external: true },
      { label: "Instagram", value: social.Instagram.handle, href: social.Instagram.href, Icon: IconBrandInstagram, external: true },
    ],
  },
  {
    title: "Download",
    items: [{ label: "CV", value: "Word document", href: person.cv, Icon: IconFileDownload, download: true }],
  },
];

// The footer sits on the same glass terrain as the hero, so the page ends where it began.
export default function Footer() {
  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <div className="footer-ground" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-top">
          <h2 id="contact-title">Want to work together?</h2>
          <div className="footer-cta">
            <p>Send a note about a project or a role. I usually reply within a day.</p>
            <a className="footer-btn" href={`mailto:${person.email}?subject=${encodeURIComponent("Hello")}`}>
              <IconMail size={20} stroke={1.6} aria-hidden />
              Email me
            </a>
          </div>
        </div>

        <div className="footer-cols">
          {groups.map((g) => (
            <nav key={g.title} aria-labelledby={`f-${g.title}`}>
              <h3 className="footer-h" id={`f-${g.title}`}>
                {g.title}
              </h3>
              <ul role="list">
                {g.items.map(({ label, value, href, Icon, external, download }) => (
                  <li key={label}>
                    <a
                      className="footer-link"
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(download ? { download: true } : {})}
                    >
                      <span className="footer-icon">
                        <Icon size={20} stroke={1.6} aria-hidden />
                      </span>
                      <span className="footer-text">
                        <span className="footer-label">{label}</span>
                        <span className="footer-value">{value}</span>
                      </span>
                      {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} {person.fullName}</span>
          <span>{person.city}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
