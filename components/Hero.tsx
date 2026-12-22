import { person } from "@/content/site";
import { projectUrl } from "@/lib/seo";
import HeroMap from "./HeroMap";

// Things a recruiter can check on the project pages
const proof = [
  { big: "0 oversold", small: "in a test of 1,000 attempts at 100 tickets", name: "Kibo Pass", href: projectUrl("kibo") },
  { big: "Charged once", small: "and never when an AI reading fails", name: "DocIntel", href: projectUrl("docintel") },
  { big: "11 projects", small: "across payments, schools, hostels and more", name: "All work", href: "#work" },
];

// The hero is a landscape of layered glass with one object per project; HeroMap adds the pins.
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-panel">
        <div className="hero-clip">
          <picture className="hero-cover">
            <source media="(max-width: 900px)" srcSet="/glass-hero-tall.webp" width={984} height={984} />
            <img src="/glass-hero.webp" alt="" width={1804} height={820} fetchPriority="high" />
          </picture>
        </div>
        <HeroMap />
      </div>
      <ul className="proof glass" role="list" aria-label="Highlights">
        {proof.map((x) => (
          <li key={x.big}>
            <a href={x.href}>
              <span className="proof-name">{x.name}</span>
              <strong>{x.big}</strong>
              <span>{x.small}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="hero-foot">
        <div className="hero-intro">
          <h1 id="hero-title">Daniel Kemboi, full-stack developer in Nairobi.</h1>
          <p>{person.intro}</p>
        </div>
        <div className="hero-actions">
          <a className="btn solid" href="#work">
            See my work
          </a>
          <a className="btn" href={`mailto:${person.email}?subject=Hello`}>
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
