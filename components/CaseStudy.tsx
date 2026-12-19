"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { caseStudies, projects, stackIcons } from "@/content/site";

// The infographic: glassy terrain with hotspots, a floating card on the open point,
// and the slate data panel on the right, modelled on the reference's "Software" block.
export default function CaseStudy({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug)!;
  const caseStudy = caseStudies[slug];
  const [active, setActive] = useState(0);
  const [cardOpen, setCardOpen] = useState(true);
  const reduce = useReducedMotion();
  const point = caseStudy.points[active];

  // Fixed pseudo-random dots for the scatter grid, so server and browser render the same thing.
  const dots = useMemo(() => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 70 }, () => ({ x: rnd() * 100, y: rnd() * 100, d: rnd() * 4, s: rnd() > 0.85 }));
  }, []);
  const bars = useMemo(() => {
    let seed = 3;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 20 }, () => 25 + rnd() * 75);
  }, []);

  const select = (i: number) => {
    setActive(i);
    setCardOpen(true);
  };

  return (
    <div className="cs" id="case-study" aria-label={`Case study: ${project.title}`} role="region">
      <div className="cs-map">
        <img className="cs-terrain" src={caseStudy.terrain} alt="" width={2000} height={1055} />

        {caseStudy.points.map((p, i) => (
          <button
            key={p.id}
            className="cs-pin"
            data-active={active === i}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => select(i)}
            aria-label={`Show point ${p.id}: ${p.title}`}
            aria-pressed={active === i}
          >
            <span aria-hidden="true">+</span>
          </button>
        ))}

        <AnimatePresence mode="wait">
          {cardOpen && (
            <motion.div
              key={point.id}
              className="cs-card"
              style={{ left: `calc(${point.x}% + 2.25rem)`, top: `calc(${point.y}% - 1.25rem)` }}
              data-flip={point.x > 60}
              initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cs-card-head">
                <span>{point.id}</span>
                <button onClick={() => setCardOpen(false)} aria-label="Close card">
                  ×
                </button>
              </div>
              <div className="cs-card-body">
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
              <div className="cs-card-foot">
                <span>Status:</span>
                <span>
                  {project.status} <Pips n={3} />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <aside className="cs-panel" aria-live="polite">
        <div className="cs-row cs-head">
          <span>Point {point.id}</span>
          <span>{project.title}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={point.id}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="cs-block">
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </div>
            <div className="cs-block">
              <div className="cs-row">
                <span>Status:</span>
                <Pips n={3} />
              </div>
              <p className="cs-big">{project.status}</p>
              <div className="cs-meter">
                <span>{point.metricLabel}</span>
                <strong>{point.metric}</strong>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="cs-block">
          <div className="cs-row cs-right">
            <span className="cs-tag">Role: {project.role}</span>
          </div>
          <div className="cs-scatter" aria-hidden="true">
            {dots.map((d, i) => (
              <i
                key={i}
                style={{ left: `${d.x}%`, top: `${d.y}%`, animationDelay: `${d.d}s` }}
                data-bright={d.s}
              />
            ))}
          </div>
          <div className="cs-row cs-area">
            <span>Year</span>
            <strong>{project.year}</strong>
          </div>
        </div>

        <div className="cs-block cs-last">
          <p className="cs-row cs-mint">Built with</p>
          <div className="cs-bars" aria-hidden="true">
            {bars.map((h, i) => (
              <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.18}s` }} data-hi={i % 4 === 1} />
            ))}
          </div>
          <ul className="built">
            {project.stack.map((name) => (
              <li key={name}>
                {stackIcons[name] && <img src={stackIcons[name]} alt="" width={18} height={18} loading="lazy" />}
                {name}
              </li>
            ))}
          </ul>
          <div className="cs-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                Visit live site<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer">
                View code<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

function Pips({ n }: { n: number }) {
  return (
    <span className="pips" aria-hidden="true">
      {Array.from({ length: 3 }, (_, i) => (
        <i key={i} data-on={i < n} />
      ))}
    </span>
  );
}
