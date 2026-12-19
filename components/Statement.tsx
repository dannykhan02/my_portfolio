// Two-tone statement. Each word is wrapped so the browser can ink it in as it scrolls into view.
const parts: { text: string; strong?: boolean; href?: string }[] = [
  { text: "Building" },
  { text: "payment flows,", strong: true, href: "#work" },
  { text: "ticketing platforms", strong: true },
  { text: "and" },
  { text: "booking systems", strong: true },
  { text: "that Kenyan businesses run on." },
];

export default function Statement() {
  return (
    <section className="statement" aria-label="What I build">
      <p className="reveal">
        {parts.map((p, i) => {
          const words = p.text.split(" ").map((w, j) => (
            <span className="w" key={j}>
              {w}{" "}
            </span>
          ));
          const cls = p.strong ? "strong" : "soft";
          return p.href ? (
            <a key={i} href={p.href} className={cls}>
              {words}
            </a>
          ) : (
            <span key={i} className={cls}>
              {words}
            </span>
          );
        })}
      </p>
    </section>
  );
}
