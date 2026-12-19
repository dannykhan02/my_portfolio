import type { IconType } from "react-icons";
import {
  SiClaude,
  SiCss,
  SiDocker,
  SiFlask,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSqlalchemy,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbChartBar, TbCreditCard, TbDeviceMobileDollar, TbShieldLock, TbVectorTriangle } from "react-icons/tb";

// Crisp vector logos in their brand colours. Tools without a public logo get a plain line icon.
const icons: Record<string, [IconType, string]> = {
  React: [SiReact, "#149eca"],
  TypeScript: [SiTypescript, "#3178c6"],
  JavaScript: [SiJavascript, "#c9a800"],
  "Next.js": [SiNextdotjs, "#000000"],
  Vite: [SiVite, "#646cff"],
  Laravel: [SiLaravel, "#ff2d20"],
  PHP: [SiPhp, "#777bb4"],
  Python: [SiPython, "#3776ab"],
  Flask: [SiFlask, "#000000"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  PostgreSQL: [SiPostgresql, "#4169e1"],
  MySQL: [SiMysql, "#4479a1"],
  MongoDB: [SiMongodb, "#47a248"],
  Redis: [SiRedis, "#ff4438"],
  Redux: [SiRedux, "#764abc"],
  SQLAlchemy: [SiSqlalchemy, "#d71f00"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  CSS: [SiCss, "#663399"],
  Docker: [SiDocker, "#2496ed"],
  "Claude API": [SiClaude, "#d97757"],
  pgvector: [TbVectorTriangle, "#243640"],
  Paystack: [TbCreditCard, "#0ba4db"],
  "M-Pesa API": [TbDeviceMobileDollar, "#2e9e48"],
  Sanctum: [TbShieldLock, "#243640"],
  Recharts: [TbChartBar, "#243640"],
};

export default function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const entry = icons[name];
  if (!entry) return null;
  const [Icon, color] = entry;
  return (
    <span className="tech-icon" aria-hidden="true">
      <Icon size={size} color={color} />
    </span>
  );
}
