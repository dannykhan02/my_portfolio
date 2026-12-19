import Chapter from "./Chapter";
import { about, certifications, experience, person } from "@/content/site";

// "May 2025" -> "2025-05" for the <time> element
const iso = (s: string) => {
  if (s === "Now") return undefined;
  const [m, y] = s.split(" ");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${y}-${String(months.indexOf(m) + 1).padStart(2, "0")}`;
};

export default function About() {
  return (
    <Chapter id="about" num={3} title="About" intro={about.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}>
      <div className="about">
        {/* A small survey tile: the terrain being scanned, with a pin on Nairobi */}
        <figure className="survey glass-frame">
          <div className="survey-view" aria-hidden="true">
            <img src="/terrain-c.webp" alt="" width={2000} height={1088} loading="lazy" />
            <span className="survey-scan" />
            <span className="survey-pin" />
          </div>
          <figcaption>
            <span>Based in {person.city}</span>
            <span className="survey-coords">1.29° S, 36.82° E</span>
          </figcaption>
        </figure>
        <div>
          <h3 className="about-h">Experience</h3>
          <ol className="timeline">
            {experience.map((j) => (
              <li key={j.company + j.start}>
                <span className="timeline-dates">
                  <time dateTime={iso(j.start)}>{j.start}</time> to{" "}
                  {j.end === "Now" ? "now" : <time dateTime={iso(j.end)}>{j.end}</time>}
                </span>
                <span className="timeline-role">{j.title}</span>
                <span className="timeline-co">{j.company}</span>
              </li>
            ))}
          </ol>
          <h3 className="about-h">Certifications</h3>
          <ul className="certs">
            {certifications.slice(0, 3).map((c) => (
              <li key={c.title}>
                {c.title}, {c.issuer} <span>{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  );
}
