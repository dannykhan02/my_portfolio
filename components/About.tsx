import Chapter from "./Chapter";
import AtWork from "./AtWork";
import HttpsSetup from "./HttpsSetup";
import Experience from "./Experience";
import { about } from "@/content/site";

// Months since Jan 2024, fixed when the site is built (static export)
const built = new Date();
const NOW_INDEX = (built.getFullYear() - 2024) * 12 + built.getMonth();

export default function About() {
  return (
    <Chapter id="about" title="About" aside={<AtWork />} intro={about.map((p) => <p key={p.slice(0, 16)}>{p}</p>)}>
      <div className="about">
        <HttpsSetup />
        <Experience nowIndex={NOW_INDEX} />
      </div>
    </Chapter>
  );
}
