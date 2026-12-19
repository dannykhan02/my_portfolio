import NairobiClock from "./NairobiClock";
import { person } from "@/content/site";

export default function TopBar() {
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
      {/* Menu opens in a later brick */}
      <button className="bar-menu" type="button">
        menu
      </button>
    </header>
  );
}
