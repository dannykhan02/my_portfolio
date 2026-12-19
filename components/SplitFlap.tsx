"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-,.&";
const TICK_MS = 55;

export type FlapRow = { text: string; accent?: boolean; small?: boolean };

type Cell = { target: string; row: number; index: number };

// Isomorphic layout effect: avoids a server warning while still running before paint in the browser.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function buildCells(rows: FlapRow[]): Cell[] {
  const cells: Cell[] = [];
  rows.forEach((r, row) => {
    [...r.text.toUpperCase()].forEach((ch, index) => {
      if (ch !== " ") cells.push({ target: ch, row, index });
    });
  });
  return cells;
}

export default function SplitFlap({ rows, label }: { rows: FlapRow[]; label: string }) {
  const columns = Math.max(...rows.map((r) => r.text.length));
  const cells = useRef(buildCells(rows)).current;
  const [chars, setChars] = useState<string[]>(() => cells.map((c) => c.target));
  const [flipping, setFlipping] = useState<boolean[]>(() => cells.map(() => false));
  const timer = useRef<number | null>(null);
  const running = useRef(false);
  const reduced = useRef(false);

  const run = useCallback(() => {
    if (running.current || reduced.current) return;
    running.current = true;
    let tick = 0;
    // Each tile settles a little after the one before it, row by row, like a real board.
    const settleAt = cells.map((c) => 6 + c.row * 5 + c.index * 1.1 + Math.random() * 3);
    const last = Math.max(...settleAt);

    timer.current = window.setInterval(() => {
      tick++;
      setChars(
        cells.map((c, i) => {
          if (tick >= settleAt[i]) return c.target;
          return CHARSET[Math.floor(Math.random() * CHARSET.length)];
        })
      );
      setFlipping(cells.map((_, i) => tick < settleAt[i] + 1));
      if (tick > last + 1) {
        if (timer.current) window.clearInterval(timer.current);
        setFlipping(cells.map(() => false));
        running.current = false;
      }
    }, TICK_MS);
  }, [cells]);

  useIsoLayoutEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) return;
    setChars(cells.map(() => " "));
    const start = window.setTimeout(run, 350);
    return () => {
      window.clearTimeout(start);
      if (timer.current) window.clearInterval(timer.current);
      running.current = false;
    };
  }, [cells, run]);

  // Render rows, grouping tiles by word so words never break across lines on small screens.
  let cursor = 0;
  return (
    <div className="flap-rows" onPointerEnter={run} aria-label={label} role="img" style={{ ["--cols" as string]: columns }}>
      {rows.map((r, rowIdx) => (
        <div className={`flap-row${r.small ? " small" : ""}`} key={rowIdx}>
          {r.text
            .toUpperCase()
            .split(" ")
            .map((word, wi) => (
              <div className="flap-word" key={wi}>
                {[...word].map((_, ci) => {
                  const i = cursor++;
                  return (
                    <span
                      className={`flap${r.accent ? " accent" : ""}`}
                      data-flipping={flipping[i]}
                      key={ci}
                      aria-hidden="true"
                    >
                      <span key={chars[i]}>{chars[i]}</span>
                    </span>
                  );
                })}
              </div>
            ))}
          {/* Blank tiles fill each row to the board's width on wider screens */}
          {Array.from({ length: columns - r.text.length }, (_, k) => (
            <span className="flap blank" key={`b${k}`} aria-hidden="true" />
          ))}
        </div>
      ))}
    </div>
  );
}
