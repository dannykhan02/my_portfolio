import TopBar from "@/components/TopBar";
import Chapter from "@/components/Chapter";
import { person } from "@/content/site";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        {/* 1. Hero: giant outlined word on a mist panel */}
        <section className="hero" id="top">
          <h1 className="sr-only">
            {person.name}, {person.role} in {person.city}
          </h1>
          <div className="hero-panel" aria-hidden="true">
            <span className="hero-word">kemboi</span>
          </div>
          <div className="hero-foot">
            <p className="hero-tagline two-tone">
              Full-stack developer in Nairobi. <span className="soft">Web apps that take payments, sell tickets and manage bookings.</span>
            </p>
            <a className="hero-scroll" href="#statement">
              Scroll down
            </a>
          </div>
        </section>

        {/* 2. Statement */}
        <section className="statement" id="statement">
          <p className="two-tone">
            <span className="soft">Building </span>
            <a href="#work">payment flows,</a> ticketing platforms <span className="soft">and</span> booking systems{" "}
            <span className="soft">that Kenyan businesses run on.</span>
          </p>
        </section>

        {/* 3. About, like "Gear" */}
        <Chapter id="about" num={3} title="About" label="Profile" slot={<div className="slot">Brick: stats row</div>}>
          <p>I build full-stack web apps with React, TypeScript, Laravel and Python.</p>
          <p>Most of what I ship handles money or bookings: M-Pesa and Paystack checkouts, ticket sales, hostel reservations and school fees.</p>
        </Chapter>

        {/* 4. Work, like "Solutions" */}
        <Chapter id="work" num={4} title="Work" label="Projects" slot={<div className="slot">Brick: tabs (Products, Client sites) and project list</div>}>
          <p>Products I&apos;ve built and websites I&apos;ve made for clients, from solo builds to leading small teams.</p>
        </Chapter>

        {/* 5. Skills, like "Capabilities" */}
        <Chapter id="skills" num={5} title="Skills" label="Stack" slot={<div className="slot">Brick: tabs with one large value each</div>}>
          <p>The languages, frameworks and services I use every day, from the database to the last button.</p>
        </Chapter>

        {/* 6. Case study, like "Software": the infographic */}
        <Chapter
          id="case-study"
          num={6}
          title="Case study"
          label="Featured build"
          slot={<div className="slot dark">Brick: project screenshot with hotspots and the slate data panel</div>}
        >
          <p>A closer look at one build: what it does, how it&apos;s put together, and where it stands today.</p>
        </Chapter>

        {/* 7. Experience */}
        <Chapter id="experience" num={7} title="Experience" label="Timeline" slot={<div className="slot">Brick: roles and certifications</div>}>
          <p>Where I&apos;ve worked, from internships to contract work and freelance clients.</p>
        </Chapter>
      </main>

      {/* Footer and contact, like the reference's dark footer */}
      <footer className="footer" id="contact">
        <div className="footer-top">
          <h2>Have a project in mind?</h2>
          <div className="footer-cta">
            <p>Tell me what you&apos;re building. I usually reply within a day.</p>
            <a className="footer-btn" href={`mailto:${person.email}`}>
              Email me
            </a>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <p className="label">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </li>
              <li>
                <a href={`https://wa.me/${person.whatsapp}`}>WhatsApp {person.whatsappDisplay}</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <ul>
              {person.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">This site</p>
            <ul>
              <li>Next.js</li>
              <li>TypeScript</li>
              <li>Motion</li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <span>&copy; {new Date().getFullYear()} {person.fullName}</span>
          <a href={person.cv} download>
            Download CV
          </a>
        </div>
      </footer>
    </>
  );
}
