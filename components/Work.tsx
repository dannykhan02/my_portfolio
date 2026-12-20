"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Chapter from "./Chapter";
import CaseStudy from "./CaseStudy";
import { caseStudies, projects, selectedWork } from "@/content/site";
import { projectUrl } from "@/lib/seo";

export default function Work() {
  const list = selectedWork.map((slug) => projects.find((p) => p.slug === slug)!);
  const [slug, setSlug] = useState(list[0].slug);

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
      title="Work"
      intro={<p>A few things I&apos;ve worked on recently. The first three have a closer look.</p>}
    >
      <Index list={list} current={slug} onOpen={open} />
      <CaseStudy key={slug} slug={slug} />
      <MoreWork />
    </Chapter>
  );
}

function Index({
  list,
  current,
  onOpen,
}: {
  list: typeof projects;
  current: string;
  onOpen: (slug: string) => void;
}) {
  return (
    <ul className="index" role="list">
      {list.map((p) => {
        const hasCase = Boolean(caseStudies[p.slug]);
        const inner = (
          <>
            <span className="index-frame" aria-hidden="true">
              <img src={p.image} alt="" loading="lazy" width={640} height={400} />
            </span>
            <span className="index-main">
              <span className="index-title">{p.title}</span>
              <span className="index-sum">{p.summary}</span>
            </span>
            <span className="index-meta">
              <span>{p.role}</span>
              <span>{p.year}</span>
            </span>
            <span className="index-status" data-status={p.status}>
              {p.status}
            </span>
            <span className="index-action">{hasCase ? "Case study" : "Project page"}</span>
          </>
        );
        return (
          <li key={p.slug} className="index-row" data-current={hasCase && current === p.slug}>
            {hasCase ? (
              <button type="button" onClick={() => onOpen(p.slug)} aria-controls="case-study" aria-pressed={current === p.slug}>
                {inner}
              </button>
            ) : (
              <a href={projectUrl(p.slug)}>
                {inner}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Every other project: a screenshot grid (a compact list on phones), each linking to its page
function MoreWork() {
  const rest = projects.filter((p) => !selectedWork.includes(p.slug));
  return (
    <section className="more-work" aria-labelledby="more-work-title">
      <div className="more-head">
        <h3 id="more-work-title">More projects</h3>
        <p>
          {rest.length} more, from school and payment systems to client sites. Each has its own page.
        </p>
      </div>
      <ul className="more-grid" role="list">
        {rest.map((p) => (
          <li key={p.slug}>
            <a href={projectUrl(p.slug)} className="more-card">
              <span className="more-shot glass-frame">
                <img src={p.image} alt="" loading="lazy" width={640} height={400} />
                <span className="index-status more-status" data-status={p.status}>
                  {p.status}
                </span>
              </span>
              <span className="more-text">
                <span className="more-title">{p.title}</span>
                <span className="more-sum">{p.summary}</span>
                <span className="more-meta">
                  {p.kind === "Client" ? "Client work" : "Product"}, {p.year}
                  <span className="more-meta-status">, {p.status}</span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
