import { caseStudies, person } from "@/content/site";
import HeroMap from "./HeroMap";

// The hero is the surveyed terrain itself; HeroMap adds the project pins.
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-panel">
        <img className="hero-terrain" src={caseStudies.docintel.terrain} alt="" width={2000} height={1055} />
        <HeroMap />
      </div>
      <div className="hero-foot">
        <div className="hero-intro">
          <h1 id="hero-title">Daniel Kemboi, full-stack developer in Nairobi.</h1>
          <p>{person.intro}</p>
        </div>
        <a className="hero-scroll" href="#work">
          See my work
        </a>
      </div>
    </section>
  );
}
