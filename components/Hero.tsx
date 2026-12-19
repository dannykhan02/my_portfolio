import { caseStudies, projects } from "@/content/site";

// The hero is the surveyed terrain itself: three pins, each opening a case study.
const pins = [
  { slug: "ticketing", x: 24, y: 46 },
  { slug: "hostels", x: 63, y: 30 },
  { slug: "school", x: 78, y: 70 },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-panel">
        <img className="hero-terrain" src={caseStudies.ticketing.terrain} alt="" width={2000} height={1055} />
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
        <h1 id="hero-title">I build the payment, ticketing and booking systems Kenyan businesses run on.</h1>
        <a className="hero-scroll" href="#work">
          See my work
        </a>
      </div>
    </section>
  );
}
