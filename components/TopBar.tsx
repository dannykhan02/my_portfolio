"use client";

import { useRef, useState } from "react";
import { IconX } from "@tabler/icons-react";
import NairobiClock from "./NairobiClock";
import { contactLinks } from "./contactLinks";
import { person } from "@/content/site";

const navLinks = (base: string) => [
  { href: `${base}#work`, label: "Work", note: "DocIntel, Kibo Pass and other projects", image: "/menu-work.webp" },
  { href: `${base}#about`, label: "About", note: "Background, experience and how I work", image: "/menu-about.webp" },
  { href: "#contact", label: "Contact", note: "Email, WhatsApp and profiles", image: "/menu-contact.webp" },
];

// On the home page links are in-page anchors; on project pages they point back home.
export default function TopBar({ home = true }: { home?: boolean }) {
  const links = navLinks(home ? "" : "/");
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // A native <dialog> gives focus trapping, Escape to close and an inert page behind it.
  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const hide = () => dialog.current?.close();

  return (
    <header className="bar">
      <a href={home ? "#top" : "/"} className="bar-brand" aria-label={home ? `${person.name}, back to top` : `${person.name}, home`}>
        <span className="bar-mark" aria-hidden="true">DK</span>
        <span className="bar-name">{person.name}</span>
        <span className="bar-muted bar-hide-sm">Full-stack developer</span>
      </a>
      <span className="bar-muted bar-hide-sm">Available for freelance</span>
      <span className="bar-hide-sm">
        <NairobiClock />
      </span>
      <button className="bar-menu" type="button" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <span className="burger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Menu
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
            <span className="menu-avail">
              <span className="menu-dot" aria-hidden="true" />
              Available for freelance
            </span>
            <button type="button" className="menu-close" onClick={hide} autoFocus aria-label="Close menu">
              <IconX size={20} stroke={1.6} aria-hidden />
            </button>
          </div>

          <nav aria-label="Main">
            <ul className="menu-links" role="list">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={hide}>
                    <span className="menu-link-text">
                      <span className="menu-link-label">{l.label}</span>
                      <span className="menu-link-note">{l.note}</span>
                    </span>
                    <img src={l.image} alt="" width={400} height={300} loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-foot">
            <ul className="menu-contact" role="list" aria-label="Contact and profiles">
              {contactLinks.map(({ label, href, Icon, external, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label === "CV" ? "Download CV" : label}
                    title={label === "CV" ? "Download CV" : label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(download ? { download: true } : {})}
                  >
                    <span className="footer-icon" data-brand={label.toLowerCase()}>
                      <Icon size={20} aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="menu-where">
              <NairobiClock />
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
