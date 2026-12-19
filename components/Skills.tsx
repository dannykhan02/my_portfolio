import Chapter from "./Chapter";
import { skills, stackIcons } from "@/content/site";

export default function Skills() {
  return (
    <Chapter id="skills" num={3} title="Skills" intro={<p>The tools I reach for most, grouped by where they sit in a project.</p>}>
      <div className="skills-grid">
        {skills.map((g) => (
          <section key={g.group} className="skill-group reveal" aria-labelledby={`sk-${g.group.replace(/\W+/g, "-")}`}>
            <h3 id={`sk-${g.group.replace(/\W+/g, "-")}`}>{g.group}</h3>
            <ul role="list">
              {g.items.map((name) => (
                <li key={name}>
                  <span className="skill-icon" aria-hidden="true">
                    {stackIcons[name] ? <img src={stackIcons[name]} alt="" width={20} height={20} loading="lazy" /> : name.slice(0, 2)}
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Chapter>
  );
}
