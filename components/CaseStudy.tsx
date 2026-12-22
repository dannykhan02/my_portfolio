"use client";

import { useState } from "react";
import { caseStudies, projects } from "@/content/site";
import TechIcon from "./TechIcon";

// One project on its own glass landscape. The numbered pins and the list in the frosted panel
// control the same three points, so either works.
export default function CaseStudy({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug)!;
  const { terrain, points } = caseStudies[slug];
  const [active, setActive] = useState(0);

  return (
    <div className="cs" id="case-study" aria-label={`Case study: ${project.title}`} role="region">
      <div className="cs-map">
        <div className="cs-cover">
          <img className="cs-terrain" src={terrain} alt="" width={1640} height={902} loading="lazy" />
          {points.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="cs-pin glass"
              aria-pressed={active === i}
              aria-label={`Show ${p.title}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => setActive(i)}
            >
              <span aria-hidden="true">{i + 1}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="cs-panel glass">
        <div className="cs-top">
          <h3>{project.title}</h3>
          <span className="index-status" data-status={project.status}>
            {project.status}
          </span>
        </div>
        <p className="cs-role">
          {project.role}, {project.year}
        </p>

        <ol className="cs-points" role="list">
          {points.map((p, i) => {
            const on = active === i;
            return (
              <li key={p.id} data-active={on}>
                <h4>
                  <button type="button" aria-expanded={on} aria-controls={`cs-point-${p.id}`} onClick={() => setActive(i)}>
                    <span className="cs-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    {p.title}
                  </button>
                </h4>
                <div className="cs-more" id={`cs-point-${p.id}`} inert={!on}>
                  <div>
                    <p>{p.body}</p>
                    <p className="cs-metric">
                      <span>{p.metricLabel}</span>
                      <strong>{p.metric}</strong>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <ul className="built" aria-label="Built with">
          {project.stack.slice(0, 6).map((name) => (
            <li key={name}>
              <TechIcon name={name} />
              {name}
            </li>
          ))}
        </ul>
        <div className="cs-links">
          <a className="btn solid" href={`/work/${project.slug}/`}>
            Full project page
          </a>
          {project.live && (
            <a className="btn" href={project.live} target="_blank" rel="noopener noreferrer">
              Live site<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
