import { person } from "@/content/site";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <h1 className="sr-only" id="hero-title">
        {person.name}, {person.role.toLowerCase()} in {person.city}
      </h1>
      <div className="hero-panel" aria-hidden="true">
        <span className="hero-word" data-text="kemboi">
          kemboi
        </span>
      </div>
      <div className="hero-foot">
        <p className="hero-tagline">
          Full-stack developer in Nairobi. <span className="soft">I build web apps that take payments, sell tickets and manage bookings.</span>
        </p>
        <a className="hero-scroll" href="#work">
          See my work
        </a>
      </div>
    </section>
  );
}
