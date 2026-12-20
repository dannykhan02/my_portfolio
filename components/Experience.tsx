"use client";

import { useState } from "react";
import { certifications, experience } from "@/content/site";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START_YEAR = 2024;

// "May 2025" -> months since Jan 2024 (0-based)
const toIndex = (s: string, now: number) => {
  if (s === "Now") return now;
  const [m, y] = s.split(" ");
  return (Number(y) - START_YEAR) * 12 + MONTHS.indexOf(m);
};
const iso = (s: string) => {
  const [m, y] = s.split(" ");
  return `${y}-${String(MONTHS.indexOf(m) + 1).padStart(2, "0")}`;
};

export default function Experience({ nowIndex }: { nowIndex: number }) {
  const [open, setOpen] = useState<number | null>(null);
  // The scale runs from Jan 2024 to the end of the current month
  const span = nowIndex + 1;
  const pct = (i: number) => `${(i / span) * 100}%`;
  const years = Array.from({ length: Math.floor(nowIndex / 12) + 1 }, (_, i) => START_YEAR + i);
  // Oldest first, so the bars step forward in time
  const jobs = [...experience].sort((a, b) => toIndex(a.start, nowIndex) - toIndex(b.start, nowIndex));

  return (
    <div className="xp">
      <h3 className="about-h">Experience</h3>

      <div className="xp-axis" aria-hidden="true">
        <span />
        <div className="xp-scale">
          {years.map((y) => (
            <span key={y} style={{ left: pct((y - START_YEAR) * 12) }}>
              {y}
            </span>
          ))}
          <span className="xp-now-label" style={{ left: pct(nowIndex + 1) }}>
            Now
          </span>
        </div>
      </div>

      <ol className="xp-list">
        {jobs.map((j, i) => {
          const s = toIndex(j.start, nowIndex);
          const e = toIndex(j.end, nowIndex) + 1;
          const ongoing = j.end === "Now";
          const isOpen = open === i;
          return (
            <li key={j.company + j.start} className="xp-row" data-open={isOpen}>
              <button
                type="button"
                className="xp-head"
                aria-expanded={isOpen}
                aria-controls={`xp-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="xp-label">
                  <span className="xp-role">{j.title}</span>
                  <span className="xp-meta">
                    {j.company},{" "}
                    <time dateTime={iso(j.start)}>{j.start}</time> to{" "}
                    {ongoing ? "now" : <time dateTime={iso(j.end)}>{j.end}</time>}
                  </span>
                </span>
                <span className="xp-track" aria-hidden="true">
                  {years.slice(1).map((y) => (
                    <i key={y} className="xp-tick" style={{ left: pct((y - START_YEAR) * 12) }} />
                  ))}
                  <i className="xp-tick now" style={{ left: pct(nowIndex + 1) }} />
                  <b className="xp-bar" data-ongoing={ongoing} style={{ left: pct(s), width: pct(e - s) }} />
                </span>
                <span className="xp-toggle" aria-hidden="true" />
              </button>
              <div
                className="xp-panel"
                id={`xp-panel-${i}`}
                role="region"
                aria-label={`${j.title}, ${j.company}`}
                inert={!isOpen}
              >
                <div className="xp-panel-inner">
                  <ul role="list">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <h3 className="about-h">Certifications</h3>
      <ul className="cert-grid" role="list">
        {[...certifications]
          .sort((a, b) => Number(b.year) - Number(a.year))
          .map((c) => (
            <li key={c.title}>
              <span className="cert-year">{c.year}</span>
              <span className="cert-title">{c.title}</span>
              <span className="cert-issuer">{c.issuer}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
