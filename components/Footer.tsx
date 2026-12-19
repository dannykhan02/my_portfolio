import { IconMail } from "@tabler/icons-react";
import { person } from "@/content/site";
import { contactLinks as links } from "./contactLinks";

// A compact footer resting on the same glass terrain as the hero, so the page ends where it began.
export default function Footer() {
  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <h2 id="contact-title">Want to work together?</h2>
            <p>Send a note about a project or a role. I usually reply within a day.</p>
          </div>
          <a className="footer-btn" href={`mailto:${person.email}?subject=${encodeURIComponent("Hello")}`}>
            <IconMail size={20} stroke={1.6} aria-hidden />
            Email me
          </a>
        </div>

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
                  <span className="footer-icon">
                    <Icon size={18} stroke={1.6} aria-hidden />
                  </span>
                  {label === "CV" ? "Download CV" : label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} {person.fullName}, {person.city}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
