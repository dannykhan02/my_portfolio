"use client";

import { useRef, useState } from "react";
import NairobiClock from "./NairobiClock";
import { person } from "@/content/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function TopBar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A native <dialog> gives us focus trapping, Escape to close and the inert page for free.
  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  return (
    <header className="bar">
      <a href="#top" className="bar-brand" aria-label={`${person.name}, back to top`}>
        <span className="bar-mark" aria-hidden="true">DK</span>
        <span className="bar-name">{person.name}</span>
        <span className="bar-dot bar-hide-sm" aria-hidden="true" />
        <span className="bar-muted bar-hide-sm">Full-stack developer</span>
      </a>
      <span className="bar-muted bar-hide-sm">Available for freelance</span>
      <span className="bar-hide-sm">
        <NairobiClock />
      </span>
      <button className="bar-menu" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        menu
      </button>

      <dialog
        ref={dialog}
        className="menu"
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && hide()}
      >
        <div className="menu-inner">
          <div className="menu-top">
            <p className="label">Menu</p>
            <button type="button" className="bar-menu" onClick={hide} autoFocus>
              close
            </button>
          </div>
          <nav aria-label="Main">
            <ol className="menu-links">
              {links.map((l, i) => (
                <li key={l.href}>
                  <a href={l.href} onClick={hide}>
                    <span className="menu-num" aria-hidden="true">{String(i + 2).padStart(2, "0")}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="menu-foot">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.cv} download>
              Download CV
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
