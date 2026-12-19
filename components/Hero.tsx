import SplitFlap from "./SplitFlap";
import NairobiClock from "./NairobiClock";
import { person } from "@/content/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <h1 className="sr-only">
          {person.name}, {person.role} in {person.city}
        </h1>
        <div className="board dark">
          <div className="board-meta">
            <NairobiClock />
            <span className="avail">Taking on freelance projects</span>
          </div>
          <SplitFlap
            label={`${person.name}, ${person.role}, ${person.city}`}
            rows={[
              { text: "DANIEL KEMBOI" },
              { text: "FULL-STACK DEVELOPER", accent: true },
              { text: "NAIROBI, KENYA", small: true },
            ]}
          />
        </div>
        <div className="hero-copy">
          <p>{person.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">
              See my work
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
