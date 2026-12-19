import type { ReactNode } from "react";

// One numbered chapter, built like the reference's Gear / Software blocks:
// a hairline with a number pill, the title on the left and intro text on the right,
// then any full-width content underneath.
export default function Chapter({
  id,
  num,
  title,
  intro,
  children,
}: {
  id: string;
  num: number;
  title: string;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="chapter" id={id} aria-labelledby={`${id}-title`}>
      <div className="chapter-rule">
        <span className="chapter-num">
          <span className="sr-only">Section </span>
          {num}
        </span>
      </div>
      <div className="chapter-body">
        <h2 className="chapter-title" id={`${id}-title`}>
          {title}
        </h2>
        <div className="chapter-text">{intro}</div>
      </div>
      {children}
    </section>
  );
}
