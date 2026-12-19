"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconArrowUpRight, IconX } from "@tabler/icons-react";
import { projects } from "@/content/site";
import TechIcon from "./TechIcon";

// The hero terrain works like a map: each pin opens a card for that project, right on the map.
const pins = [
  { slug: "docintel", x: 24, y: 46 },
  { slug: "kibo", x: 63, y: 30 },
  { slug: "hostels", x: 78, y: 70 },
];

export default function HeroMap() {
  const [open, setOpen] = useState<string | null>(null);
  const [small, setSmall] = useState(false);
  const mapRef = useRef<HTMLUListElement>(null);

  // On phones the card opens as a sheet at the bottom of the screen.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Close with Escape or a click anywhere off the open pin and card.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      const inPin = mapRef.current?.querySelector(`[data-slug="${open}"]`)?.contains(t);
      const inCard = document.getElementById(`map-card-${open}`)?.contains(t);
      if (!inPin && !inCard) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <ul className="hero-pins" aria-label="Projects on the map" ref={mapRef}>
      {pins.map((pin, i) => {
        const p = projects.find((x) => x.slug === pin.slug)!;
        const isOpen = open === pin.slug;
        const cardId = `map-card-${pin.slug}`;
        return (
          <li
            key={pin.slug}
            data-slug={pin.slug}
            data-flip={pin.x > 60}
            data-low={pin.y > 55}
            data-open={isOpen}
            style={{ left: `${pin.x}%`, top: `${pin.y}%`, animationDelay: `${0.4 + i * 0.15}s` }}
          >
            <button
              type="button"
              className="hero-pin"
              aria-expanded={isOpen}
              aria-controls={cardId}
              onClick={() => setOpen(isOpen ? null : pin.slug)}
            >
              <span className="hero-pin-dot" aria-hidden="true">
                <span className="hero-pin-plus">+</span>
              </span>
              <span className="hero-pin-label">{p.title}</span>
            </button>

            {isOpen && portal(small, (
              <div className={`map-card${small ? " sheet" : ""}`} id={cardId} role="dialog" aria-label={p.title}>
                <div className="map-card-head">
                  <span className="index-status" data-status={p.status}>
                    {p.status}
                  </span>
                  <button type="button" className="map-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
                    <IconX size={16} aria-hidden />
                  </button>
                </div>
                <img className="map-shot" src={p.image} alt={`Screenshot of ${p.title}`} width={1152} height={720} />
                <div className="map-body">
                  <h2>{p.title}</h2>
                  <p>{p.summary}</p>
                  <p className="map-meta">
                    {p.role.split(",")[0]}, {p.year}
                  </p>
                  <ul className="map-stack" aria-label="Built with">
                    {p.stack.slice(0, 4).map((name) => (
                      <li key={name}>
                        <TechIcon name={name} size={14} />
                        {name}
                      </li>
                    ))}
                  </ul>
                  <div className="map-actions">
                    {p.live && (
                      <a className="map-btn solid" href={p.live} target="_blank" rel="noopener noreferrer">
                        Open project
                        <IconArrowUpRight size={16} aria-hidden />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    <a className="map-btn" href={`#case-${p.slug}`} onClick={() => setOpen(null)}>
                      Read case study
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </li>
        );
      })}
    </ul>
  );
}

function portal(toBody: boolean, node: React.ReactNode) {
  return toBody ? createPortal(node, document.body) : node;
}
