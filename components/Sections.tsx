import { about, certifications, experience, person, skills } from "@/content/site";

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <figure className="portrait" style={{ margin: 0 }}>
          <img src={person.photo} alt={`Portrait of ${person.name}`} loading="lazy" />
          <figcaption>{person.city.toUpperCase()}</figcaption>
        </figure>
        <div>
          <div className="section-head" style={{ marginBottom: "1.5rem" }}>
            <h2 id="about-title">About</h2>
          </div>
          <div className="about-text">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="exp-title">Experience</h2>
          <p>Where I&apos;ve worked, most recent first.</p>
        </div>
        <ol className="timeline">
          {experience.map((j) => (
            <li className="job" key={j.company + j.start}>
              <div className="job-dates">
                {j.start}
                <br />
                to {j.end}
              </div>
              <div>
                <h3>{j.title}</h3>
                <p className="job-company">{j.company}</p>
                <ul>
                  {j.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="certs">
          <h3>Certifications</h3>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c.title}>
                <div>
                  {c.title}
                  <br />
                  <span>{c.issuer}</span>
                </div>
                <span>{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="skills-title">Skills</h2>
          <p>The tools I use day to day.</p>
        </div>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const mail = `mailto:${person.email}?subject=${encodeURIComponent("Project enquiry")}`;
  return (
    <section className="section contact dark" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Have a project in mind?</h2>
        <p className="contact-lead">
          Tell me what you&apos;re building. I usually reply within a day.
        </p>
        <div className="contact-ways">
          <a href={mail}>
            <span>Email</span>
            <span>{person.email}</span>
          </a>
          <a href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <span>WhatsApp</span>
            <span>{person.whatsappDisplay}</span>
          </a>
          {person.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              <span>{s.label}</span>
              <span>{s.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap footer-inner">
        <span>&copy; {new Date().getFullYear()} {person.fullName}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
