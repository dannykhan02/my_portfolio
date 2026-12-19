import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Work from "@/components/Work";
import About from "@/components/About";
import { person } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <TopBar />
      <main>
        <Hero />
        <Statement />
        <Work />
        <About />
      </main>
      <footer className="footer" id="contact" aria-labelledby="contact-title">
        <div className="footer-top">
          <h2 id="contact-title">Have a project in mind?</h2>
          <div className="footer-cta">
            <p>Tell me what you&apos;re building. I usually reply within a day.</p>
            <a className="footer-btn" href={`mailto:${person.email}?subject=${encodeURIComponent("Project enquiry")}`}>
              Email me
            </a>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <h3 className="label">Contact</h3>
            <ul>
              <li>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </li>
              <li>
                <a href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {person.whatsappDisplay}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="label">Elsewhere</h3>
            <ul>
              {person.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="label">Download</h3>
            <ul>
              <li>
                <a href={person.cv} download>
                  CV (Word document)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} {person.fullName}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
