import { IconArrowUp, IconMail } from "@tabler/icons-react";
import { person } from "@/content/site";
import { contactLinks as links } from "./contactLinks";

// The page ends on the same glass landscape it began with: an envelope on the right, and one
// frosted panel with every way to get in touch.
export default function Footer() {
  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <picture className="footer-scene">
        <source media="(max-width: 900px)" srcSet="/glass-footer-tall.webp" width={820} height={574} />
        <img src="/glass-footer.webp" alt="" width={1804} height={738} loading="lazy" />
      </picture>
      <div className="footer-panel glass">
        <h2 id="contact-title">Want to work together?</h2>
        <p>Send a note about a project or a role. I usually reply within a day.</p>
        <a className="btn solid footer-btn" href={`mailto:${person.email}?subject=${encodeURIComponent("Hello")}`}>
          <IconMail size={20} aria-hidden />
          Email me
        </a>
        <nav aria-label="Contact and profiles">
          <ul className="footer-links" role="list">
            {links.map(({ label, value, href, Icon, external, download }) => (
              <li key={label}>
                <a
                  className="footer-link"
                  href={href}
                  title={value}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(download ? { download: true } : {})}
                >
                  <span className="footer-icon" data-brand={label.toLowerCase()}>
                    <Icon size={24} aria-hidden />
                  </span>
                  {label === "CV" ? "Download CV" : label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="footer-legal glass">
        <span>
          &copy; {new Date().getFullYear()} {person.fullName}, {person.city}
        </span>
        <a href="#top">
          Back to top
          <IconArrowUp size={16} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
