"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, type Project } from "@/content/site";

type Filter = "All" | "Product" | "Client";
const filters: { key: Filter; label: string }[] = [
  { key: "All", label: "All work" },
  { key: "Product", label: "Products" },
  { key: "Client", label: "Client sites" },
];

export default function Departures() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<string | null>(projects[0].slug);
  const reduce = useReducedMotion();

  const shown = projects.filter((p) => filter === "All" || p.kind === filter);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-title">Work</h2>
          <p>Products I&apos;ve built and sites I&apos;ve made for clients. Open any row for the full story.</p>
        </div>

        <div className="dep-filter" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="dep">
          <div className="dep-head" aria-hidden="true">
            <span>Year</span>
            <span>Project</span>
            <span>Role</span>
            <span>Built with</span>
            <span>Status</span>
            <span />
          </div>
          <motion.ul layout={!reduce} style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((p) => (
                <Row
                  key={p.slug}
                  project={p}
                  isOpen={open === p.slug}
                  onToggle={() => setOpen((o) => (o === p.slug ? null : p.slug))}
                  reduce={!!reduce}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Row({
  project: p,
  isOpen,
  onToggle,
  reduce,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
  reduce: boolean;
}) {
  const panelId = `panel-${p.slug}`;
  return (
    <motion.li
      layout={!reduce}
      className="dep-row"
      data-open={isOpen}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h3 style={{ margin: 0, font: "inherit" }}>
        <button className="dep-row-btn" aria-expanded={isOpen} aria-controls={panelId} onClick={onToggle}>
          <span className="dep-year">{p.year}</span>
          <span className="dep-title">{p.title}</span>
          <span className="dep-role">{p.role}</span>
          <span className="dep-stack">{p.stack.slice(0, 3).join(", ")}</span>
          <span className="status" data-status={p.status}>
            {p.status === "Live" ? "LIVE" : "IN PROGRESS"}
          </span>
          <span className="dep-toggle" aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            className="dep-panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dep-detail dark">
              <div className="dep-shot">
                <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
              </div>
              <div className="dep-text">
                <p>{p.overview}</p>
                <div>
                  <h4>The challenge</h4>
                  <p>{p.challenge}</p>
                </div>
                <div>
                  <h4>What I did</h4>
                  <p>{p.approach}</p>
                </div>
                <ul>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Built with">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {(p.live || p.code) && (
                  <div className="dep-links">
                    {p.live && (
                      <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">
                        Visit live site
                      </a>
                    )}
                    {p.code && (
                      <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer">
                        View code on GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
