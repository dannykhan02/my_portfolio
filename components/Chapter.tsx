import type { ReactNode } from "react";

// One numbered chapter, built like the reference's Gear / Software blocks:
// a hairline, the title on the left and intro text on the right,
// then any full-width content underneath.
export default function Chapter({
  id,
  title,
  intro,
  aside,
  children,
}: {
  id: string;
  title: string;
  intro: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="chapter" id={id} aria-labelledby={`${id}-title`}>
      <div className="chapter-rule" />
      {aside ? (
        // With an illustration: title and text on the left, picture on the right
        <div className="chapter-body has-aside">
          <div className="chapter-left">
            <h2 className="chapter-title" id={`${id}-title`}>
              {title}
            </h2>
            <div className="chapter-text">{intro}</div>
          </div>
          <div className="chapter-aside">{aside}</div>
        </div>
      ) : (
        <div className="chapter-body">
          <h2 className="chapter-title" id={`${id}-title`}>
            {title}
          </h2>
          <div className="chapter-text">{intro}</div>
        </div>
      )}
      {children}
    </section>
  );
}
