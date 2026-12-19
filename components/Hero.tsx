import { caseStudies, coreStack, person, projects } from "@/content/site";

// The hero is the surveyed terrain itself: three pins, each opening a case study.
const pins = [
  { slug: "docintel", x: 24, y: 46 },
  { slug: "kibo", x: 63, y: 30 },
  { slug: "hostels", x: 78, y: 70 },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-panel">
        <img className="hero-terrain" src={caseStudies.docintel.terrain} alt="" width={2000} height={1055} />
        <ul className="hero-pins" aria-label="Case studies">
          {pins.map((p, i) => {
            const project = projects.find((x) => x.slug === p.slug)!;
            return (
              <li key={p.slug} data-flip={p.x > 60} style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${0.4 + i * 0.15}s` }}>
                <a href={`#case-${p.slug}`}>
                  <span className="hero-pin-dot" aria-hidden="true">+</span>
                  <span className="hero-pin-label">{project.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="hero-foot">
        <div className="hero-intro">
          <p className="hero-avail">
            <span className="hero-dot" aria-hidden="true" />
            Available for freelance work
          </p>
          <h1 id="hero-title">Daniel Kemboi, full-stack developer in Nairobi.</h1>
          <p>{person.intro}</p>
          <p className="hero-stack">
            <span className="sr-only">Core stack: </span>
            {coreStack.join(", ")}
          </p>
        </div>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">
            View my work
          </a>
          <a className="btn" href={person.cv} download>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
