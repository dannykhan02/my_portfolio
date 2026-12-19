"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Chapter from "./Chapter";
import CaseStudy from "./CaseStudy";
import { caseStudies, projects, selectedWork, stackIcons, type Project } from "@/content/site";

export default function Work() {
  const list = selectedWork.map((slug) => projects.find((p) => p.slug === slug)!);
  const featured = list.filter((p) => caseStudies[p.slug]);
  const more = list.filter((p) => !caseStudies[p.slug]);
  const [slug, setSlug] = useState(featured[0].slug);

  const open = (next: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    // The case study morphs from one project to the next where the browser supports it.
    if (doc.startViewTransition && !reduce && next !== slug) {
      doc.startViewTransition(() => flushSync(() => setSlug(next)));
    } else {
      setSlug(next);
    }
    document.getElementById("case-study")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  // Hero pins link to #case-<slug>; open that case study when the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#case-(.+)$/);
      if (m && caseStudies[m[1]]) open(m[1]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Chapter
      id="work"
      num={2}
      title="Work"
      intro={<p>A few things I&apos;ve worked on recently. The first three have a closer look.</p>}
    >
      <ul className="cards cards-featured" role="list">
        {featured.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} size="large" onCase={() => open(p.slug)} current={slug === p.slug} />
          </li>
        ))}
      </ul>
      <CaseStudy key={slug} slug={slug} />
      <h3 className="cards-more-title">More projects</h3>
      <ul className="cards cards-more" role="list">
        {more.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} size="small" />
          </li>
        ))}
      </ul>
    </Chapter>
  );
}

function ProjectCard({
  project: p,
  size,
  onCase,
  current,
}: {
  project: Project;
  size: "large" | "small";
  onCase?: () => void;
  current?: boolean;
}) {
  const headingId = `card-${p.slug}`;
  return (
    <article className={`card card-${size} reveal`} aria-labelledby={headingId} data-current={current}>
      <div className="card-shot glass-frame">
        <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" width={1152} height={720} />
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3 id={headingId}>{p.title}</h3>
          <span className="index-status" data-status={p.status}>
            {p.status}
          </span>
        </div>
        <p className="card-sum">{p.summary}</p>
        <dl className="card-meta">
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{p.year}</dd>
          </div>
        </dl>
        <ul className="card-stack" aria-label="Built with">
          {p.stack.slice(0, size === "large" ? 6 : 4).map((name) => (
            <li key={name}>
              {stackIcons[name] && <img src={stackIcons[name]} alt="" width={16} height={16} loading="lazy" />}
              {name}
            </li>
          ))}
        </ul>
        <div className="card-actions">
          {onCase && (
            <button type="button" className="btn btn-solid" onClick={onCase} aria-controls="case-study" aria-pressed={current}>
              {current ? "Showing case study" : "Case study"}
            </button>
          )}
          {p.live && (
            <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">
              Live site<span className="sr-only"> for {p.title} (opens in a new tab)</span>
            </a>
          )}
          {p.code && !onCase && (
            <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer">
              Code<span className="sr-only"> for {p.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
