"use client";

import { useEffect, useState } from "react";
import MotionButton from "./MotionButton";
import { useMotion } from "./useMotion";
import { person } from "@/content/site";

type Part = ["k" | "f" | "t", string];
const LINES: Part[][] = [
  [["k", "const "], ["t", "order = "], ["k", "await "], ["f", "pay"], ["t", "(cart)"]],
  [["k", "if "], ["t", "(order.paid) {"]],
  [["k", "  await "], ["f", "issueTickets"], ["t", "(order)"]],
  [["k", "  await "], ["f", "notify"], ["t", "(order.buyer)"]],
  [["t", "} "], ["k", "else "], ["t", "{"]],
  [["k", "  await "], ["f", "releaseSeats"], ["t", "(order)"]],
  [["t", "}"]],
];
const GAP = 4; // ticks of rest between lines
let at = 0;
const CODE = LINES.map((parts) => {
  const length = parts.reduce((n, [, t]) => n + t.length, 0);
  const line = { parts, length, start: at };
  at += length + GAP;
  return line;
});
const TOTAL = at;
const END = TOTAL + 50; // hold the finished file before starting again

// Daniel at his desk: a rendered 3D scene in three layers (room, body, head) with code being
// typed on the monitor in between. Starts finished, so it reads well without JavaScript too.
export default function AtWork() {
  const { ref, playing, running, toggle } = useMotion<HTMLElement>();
  const [typed, setTyped] = useState(END);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTyped((n) => (n >= END ? 0 : n + 1)), 75);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <figure ref={ref} className="atwork glass-frame" data-playing={running}>
      <div
        className="desk"
        role="img"
        aria-label={`${person.name} at his desk, wearing headphones. Code for a ticket checkout is being typed on the monitor.`}
      >
        <div className="desk-scene">
        <img src="/desk-room.webp" alt="" width={1760} height={1100} loading="lazy" className="desk-room" />
        <svg viewBox="0 0 960 600" className="desk-layer" aria-hidden="true">
          <defs>
            <clipPath id="dk-screen">
              <rect x="417" y="241.5" width="370.6" height="212.2" />
            </clipPath>
          </defs>
          <g clipPath="url(#dk-screen)">
            <rect x="417" y="241" width="371" height="17" fill="#0d1a20" opacity="0.6" />
            <rect x="417" y="258" width="62" height="196" fill="#0d1a20" opacity="0.35" />
            <rect x="479" y="241" width="86" height="17" fill="#2d4b58" opacity="0.75" />
            <rect x="479" y="241" width="86" height="1.6" fill="#8fd6c6" />
            <text x="489" y="253" className="dk-tab">checkout.ts</text>
            <circle cx="427" cy="249.5" r="2.6" fill="#6d8591" /><circle cx="436" cy="249.5" r="2.6" fill="#6d8591" /><circle cx="445" cy="249.5" r="2.6" fill="#6d8591" />
            <rect x="426" y="265" width="24" height="3.6" rx="1.8" fill="#93a8b2" opacity="0.7" />
            <rect x="428" y="277" width="34" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="290" width="26" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="303" width="32" height="4" rx="2" fill="#8fd6c6" opacity="1" /><rect x="428" y="316" width="38" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="329" width="22" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="342" width="30" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="434" y="355" width="27" height="4" rx="2" fill="#6d8591" opacity="0.55" /><rect x="428" y="368" width="36" height="4" rx="2" fill="#6d8591" opacity="0.55" />
            {CODE.map((line, i) => {
              const y = 279 + i * 18.6;
              const shown = Math.max(0, Math.min(line.length, typed - line.start));
              let left = shown;
              return (
                <g key={i}>
                  <text x="488" y={y} className="dk-num">
                    {String(i + 1)}
                  </text>
                  <text x="501" y={y} className="dk-code">
                    {line.parts.map(([kind, text], k) => {
                      const part = text.slice(0, Math.max(0, left));
                      left -= text.length;
                      return (
                        <tspan key={k} className={`c-${kind}`}>
                          {part.replace(/ /g, "\u00a0")}
                        </tspan>
                      );
                    })}
                  </text>
                  {running && typed >= line.start && typed < line.start + line.length + 1 && (
                    <rect x={502 + shown * 7.8} y={y - 11} width="2" height="14" fill="#fbfcfc" />
                  )}
                </g>
              );
            })}
            <rect x="479" y="405" width="309" height="49" fill="#0d1a20" opacity="0.5" />
            <text x="489" y="422" className="dk-term">$ php artisan test</text>
            {typed >= TOTAL + 6 && (
              <text x="489" y="439" className="dk-term dk-pass">
                All tests passed
              </text>
            )}
          </g>
        </svg>
        <img src="/desk-body.webp" alt="" width={611} height={409} loading="lazy" className="desk-part desk-body" style={{ left: "12.39%", top: "62.82%", width: "34.72%" }} />
        <img src="/desk-head.webp" alt="" width={253} height={339} loading="lazy" className="desk-part desk-head" style={{ left: "23.07%", top: "36.18%", width: "14.38%" }} />
        <svg viewBox="0 0 960 600" className="desk-layer desk-steam" aria-hidden="true">
          <path d="M887 505 q-8 -14 0 -28 q8 -14 0 -30" />
          <path d="M897 505 q8 -16 0 -30 q-8 -14 1 -30" />
        </svg>
        </div>
      </div>
      <MotionButton playing={playing} onClick={toggle} what="the desk animation" />
    </figure>
  );
}
