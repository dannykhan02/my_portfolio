"use client";

import { useState } from "react";
import type { Flow } from "@/content/site";

// One request travelling from the browser to the result. Pick a case to see how far it
// gets and what the backend does about it.
export default function CaseFlow({ flow }: { flow: Flow }) {
  const [active, setActive] = useState(0);
  const c = flow.cases[active];
  const last = flow.steps.length - 1;
  const reach = c.stopsAt ?? last;

  return (
    <div className="flow" data-stopped={c.stopsAt !== undefined}>
      <div className="flow-cases" role="group" aria-label="Choose a case">
        {flow.cases.map((x, i) => (
          <button key={x.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {x.label}
          </button>
        ))}
      </div>

      <ol className="flow-steps" role="list" key={active}>
        {flow.steps.map((s, i) => {
          const state = i === c.stopsAt ? "stop" : i <= reach ? "pass" : "idle";
          return (
            <li key={s.name} data-state={state} style={{ "--i": i } as React.CSSProperties}>
              <span className="flow-dot" aria-hidden="true" />
              <span className="flow-where">{s.where}</span>
              <span className="flow-name">{s.name}</span>
              <span className="sr-only">
                {state === "stop" ? ": handled here" : state === "pass" ? ": passed" : ": not reached"}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="flow-out" aria-live="polite">
        <p className="flow-result">{c.result}</p>
        <p>{c.body}</p>
      </div>
    </div>
  );
}
