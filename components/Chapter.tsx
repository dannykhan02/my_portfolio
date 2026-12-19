import type { ReactNode } from "react";

// One numbered chapter, built like the reference's Gear / Solutions / Software blocks:
// a hairline with a number pill, a huge thin title, a small label on the left and text on the right.
export default function Chapter({
  id,
  num,
  title,
  label,
  children,
  slot,
}: {
  id: string;
  num: number;
  title: string;
  label: string;
  children: ReactNode;
  slot?: ReactNode;
}) {
  return (
    <section className="chapter" id={id} aria-labelledby={`${id}-title`}>
      <div className="chapter-rule">
        <span className="chapter-num" aria-hidden="true">
          {num}
        </span>
      </div>
      <h2 className="chapter-title" id={`${id}-title`}>
        {title}
      </h2>
      <div className="chapter-body">
        <p className="label">{label}</p>
        <div className="chapter-text">{children}</div>
      </div>
      {slot}
    </section>
  );
}
