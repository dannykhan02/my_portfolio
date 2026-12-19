// All portfolio content lives here. Adding a project is a data edit, not a code change.

export const person = {
  name: "Daniel Kemboi",
  fullName: "Daniel Kemboi Kimaiyo",
  role: "Full-stack developer",
  city: "Nairobi, Kenya",
  email: "danielkemboi462@gmail.com",
  whatsapp: "254746604602",
  whatsappDisplay: "+254 746 604 602",
  cv: "/Daniel-Kemboi-CV.docx",
  intro: "Lately I've been working on document AI, event ticketing and payments.",
  socials: [
    { label: "GitHub", handle: "dannykhan02", href: "https://github.com/dannykhan02" },
    { label: "LinkedIn", handle: "daniel-kemboi", href: "https://www.linkedin.com/in/daniel-kemboi-73386a293/" },
    { label: "Instagram", handle: "danny_khan01", href: "https://www.instagram.com/danny_khan01" },
  ],
};

export const about = [
  "I'm a full-stack developer based in Nairobi. Most days that means React and TypeScript on the front, and Laravel or Python on the back.",
  "A lot of my work ends up touching money and bookings, so I spend time on the quiet parts: sign-in, permissions, payment callbacks and keeping databases quick.",
  "I'm open to freelance projects and full-time roles.",
];

export type Status = "Live" | "In progress";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  highlights: string[];
  stack: string[];
  status: Status;
  image: string;
  live?: string;
  code?: string;
  kind: "Product" | "Client";
};

export const projects: Project[] = [
  {
    slug: "docintel",
    title: "DocIntel",
    year: "2026",
    role: "Full-stack developer",
    kind: "Product",
    summary: "Reads long, complex documents and shows the findings, risks, evidence and decisions inside them.",
    overview:
      "A document intelligence app for teams whose work lives in documents. Upload a PDF, Word file, spreadsheet or image, and it pulls out what matters with links back to the source.",
    challenge: "Making AI findings trustworthy enough to act on, across very different file types.",
    approach:
      "Every finding is tied to the passage it came from and highlighted in the original file. Claude does the reading; PostgreSQL with pgvector handles search.",
    highlights: [
      "Findings linked to highlighted source passages",
      "Deadlines turned into reminders",
      "Search and comparison across related documents",
    ],
    stack: ["React", "TypeScript", "Vite", "Laravel", "PostgreSQL", "pgvector", "Redis", "Claude API"],
    status: "Live",
    image: "/docintel.webp",
    live: "https://docintel.co.ke",
  },
  {
    slug: "kibo",
    title: "Kibo Pass",
    year: "2026",
    role: "Full-stack developer, team project",
    kind: "Product",
    summary: "Event ticketing for Kenya: checkout in shillings, a QR ticket for every seat, and scanning at the door.",
    overview:
      "An event ticketing platform built with a small team. Organizers run events from their own workspace, buyers pay through Paystack, and door staff scan tickets on their phones.",
    challenge: "Selling tickets without overselling or losing a payment, even when many people buy at once.",
    approach:
      "Totals are fixed at reservation, every payment attempt is saved before the provider is called, and database constraints guarantee one ticket per seat.",
    highlights: [
      "Paystack checkout in KES",
      "Individual QR ticket and PDF per seat",
      "Two-step verification for organizers",
    ],
    stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Redis", "Paystack"],
    status: "In progress",
    image: "/kibo.webp",
  },
  {
    slug: "ticketing",
    title: "Ticketing System",
    year: "2024",
    role: "Technical lead",
    kind: "Product",
    summary: "End-to-end ticket management with role-based access, automated notifications, M-Pesa and Paystack payments, and an analytics dashboard.",
    overview:
      "A ticketing platform built for high volume, with real-time updates and reporting that turns ticket history into business insight. I led the technical side of the build.",
    challenge:
      "Handling a high volume of tickets with real-time updates, while keeping a complete history for reporting.",
    approach:
      "A dashboard with real-time WebSocket notifications, and database indexing that cut ticket resolution time by 40%.",
    highlights: [
      "Real-time notifications over WebSockets",
      "M-Pesa and Paystack payment flows",
      "Reporting dashboards for business insight",
    ],
    stack: ["TypeScript", "React", "Redux", "Flask", "PostgreSQL", "M-Pesa API", "Paystack"],
    status: "Live",
    image: "/ticketing_system.png",
    live: "https://pulse-ticket-verse.netlify.app",
    code: "https://github.com/JBcollo2/pulse",
  },
  {
    slug: "hostels",
    title: "Moringa Hostel App",
    year: "2025",
    role: "Full-stack developer",
    kind: "Product",
    summary: "Student accommodation search, booking and M-Pesa payment, with admin dashboards.",
    overview:
      "A platform connecting students with accommodation. I built both the frontend and backend: search, booking, payments and the admin side.",
    challenge:
      "Complex search queries and heavy, high-resolution photos, without slowing the site down or weakening sign-in security.",
    approach:
      "JWT authentication with role-based access, and lazy-loaded images that halved page load times.",
    highlights: [
      "Authentication with role-based access control",
      "M-Pesa payments for bookings",
      "Admin functions in Flask, deployed on cPanel",
    ],
    stack: ["React", "Flask", "SQLAlchemy", "M-Pesa API", "Tailwind CSS"],
    status: "Live",
    image: "/Moringa_Hostel.png",
    live: "https://moringahostels.netlify.app",
    code: "https://github.com/JBcollo1/front-end-hostels",
  },
  {
    slug: "magnet",
    title: "Magnet Custom System",
    year: "2024",
    role: "Solo developer",
    kind: "Product",
    summary: "Custom fridge-magnet orders: design upload, order tracking and delivery across several cities.",
    overview:
      "A complete ordering system for custom magnets, built alone. Customers upload a design, pay, and follow the order until it's delivered.",
    challenge:
      "Making design uploads easy for customers while keeping orders and deliveries in several cities in sync.",
    approach:
      "Careful file-upload handling and a simple design step that cut order completion time by 60%.",
    highlights: [
      "Design upload and preview",
      "Multi-city delivery coordination",
      "Order tracking and customer profiles",
    ],
    stack: ["TypeScript", "Flask", "SQLAlchemy", "M-Pesa API", "Tailwind CSS"],
    status: "Live",
    image: "/magnet.png",
    live: "https://magnet12.netlify.app/",
    code: "https://github.com/JBcollo1/magnet",
  },
  {
    slug: "school",
    title: "School Management System",
    year: "2026",
    role: "Full-stack developer",
    kind: "Product",
    summary: "Enrolment, fees, timetables, attendance and reports, with separate views for admins, teachers and parents.",
    overview:
      "A Laravel REST API with a React and TypeScript frontend. It covers enrolment, fee collection, timetabling, attendance and academic reports, with a dashboard for each role.",
    challenge:
      "A relational schema for students, teachers, classes, grades and fee payments that keeps queries fast as the school grows.",
    approach:
      "Indexed relational tables, Laravel Sanctum token authentication, and React Query on the frontend to keep the dashboard responsive.",
    highlights: [
      "Core API and MySQL schema complete, documented in Postman",
      "Role-based access with Laravel Sanctum",
      "Fee and attendance charts with Recharts",
    ],
    stack: ["Laravel", "React", "TypeScript", "MySQL", "Sanctum", "Recharts"],
    status: "In progress",
    image: "/school_management.png",
  },
  {
    slug: "food",
    title: "Food Delivery System",
    year: "2024",
    role: "Team lead",
    kind: "Product",
    summary: "Ordering, restaurant management, payments and live order tracking.",
    overview:
      "A food ordering and delivery platform covering everything from the customer's order to the rider's route. I lead the team building it.",
    challenge:
      "Coordinating live GPS tracking, orders, payments and vendor inventory without the customer feeling any of the complexity.",
    approach:
      "Separate services for orders, payments and tracking, with a PHP vendor portal deployed on cPanel.",
    highlights: [
      "Live order tracking",
      "Vendor portal and inventory management",
      "M-Pesa and Paystack checkout",
    ],
    stack: ["React", "Flask", "SQLAlchemy", "PHP", "M-Pesa API", "Paystack"],
    status: "In progress",
    image: "/food_delivery_system.png",
    live: "https://castino.netlify.app",
    code: "https://github.com/JBcollo1/flutter-food-fusion",
  },
  {
    slug: "chama",
    title: "Chama Web3 Platform",
    year: "2025",
    role: "Full-stack blockchain developer",
    kind: "Product",
    summary: "Community savings groups (chamas) run on smart contracts, so every contribution is on the record.",
    overview:
      "A decentralised app for chamas. Members contribute ERC-20 tokens governed by smart contracts on Avalanche, so the group's money is transparent and payouts are automatic.",
    challenge:
      "Secure contributions and withdrawals that still feel simple to people used to paper records and WhatsApp groups.",
    approach:
      "Solidity contracts tested with Hardhat on Avalanche C-Chain, a FastAPI backend and a React frontend.",
    highlights: [
      "Smart contracts in Solidity, tested with Hardhat",
      "Token-based contributions for transparent records",
      "React frontend, FastAPI backend",
    ],
    stack: ["React", "Solidity", "Web3.js", "FastAPI", "Avalanche"],
    status: "In progress",
    image: "/Chama.png",
  },
  {
    slug: "aceoffades",
    title: "Ace of Fades Barber Shop",
    year: "2024",
    role: "Full-stack developer",
    kind: "Client",
    summary: "A barber shop site with online booking, a service menu and a gallery of cuts.",
    overview:
      "A website for a barber shop where customers can see services and prices, browse past work and book a slot online.",
    challenge: "A booking system that fits how the shop already schedules its barbers.",
    approach:
      "A custom Laravel booking backend matched to the shop's workflow, which cut booking conflicts by 80%.",
    highlights: [
      "Online booking, replacing most phone bookings",
      "Services with prices and durations",
      "Before-and-after gallery",
    ],
    stack: ["Laravel", "PHP", "JavaScript", "CSS"],
    status: "Live",
    image: "/Ace_of_fade.png",
    live: "https://aceoffades.africa/",
  },
  {
    slug: "lumelink",
    title: "LumeLink Technologies",
    year: "2024",
    role: "Lead developer",
    kind: "Client",
    summary: "A company site for a technology firm, with map integration and light and dark modes.",
    overview:
      "A professional website for LumeLink Technologies that presents their services, with interactive maps and a dark mode.",
    challenge: "Map integrations are heavy; the site still had to load fast on any device.",
    approach: "Code splitting, lazy-loaded components and optimised images, for a 97/100 PageSpeed score.",
    highlights: [
      "Delivered 10 days ahead of schedule",
      "Reusable component library",
      "Animations with Framer Motion",
    ],
    stack: ["React", "Vite", "Tailwind CSS"],
    status: "Live",
    image: "/lumelink.png",
    live: "https://lumelink.netlify.app/",
  },
  {
    slug: "galana",
    title: "Galana",
    year: "2024",
    role: "Frontend developer",
    kind: "Client",
    summary: "A responsive landing page presenting Galana's services and past work.",
    overview: "A landing page for Galana that shows their services and portfolio and works well on every screen size.",
    challenge: "A visually rich page that still loads quickly on mobile data.",
    approach: "Responsive layouts and optimised asset loading, for a 95+ PageSpeed score.",
    highlights: ["95+ Google PageSpeed score", "Scroll animations", "Fully responsive"],
    stack: ["React", "JavaScript", "CSS"],
    status: "Live",
    image: "/galana.png",
    live: "https://galana.netlify.app/",
  },
];

export type Job = {
  title: string;
  company: string;
  start: string;
  end: string;
  points: string[];
};

export const experience: Job[] = [
  {
    title: "Independent contractor, programmer",
    company: "Twinfusion Limited",
    start: "May 2025",
    end: "Jul 2025",
    points: [
      "Built API integrations and custom applications, including PerfexCRM solutions",
      "Delivered websites, mobile apps and IT support for the company's clients",
      "Handled change requests on university project implementations",
      "Provided first-line support with a 24-hour response commitment",
    ],
  },
  {
    title: "Full-stack developer",
    company: "Freelance",
    start: "Feb 2024",
    end: "Now",
    points: [
      "Designed and built web apps for 20+ clients across different industries",
      "Built custom CMSs, online shops and data dashboards",
      "Cut load times by an average of 45% through performance work",
    ],
  },
  {
    title: "Software engineering intern",
    company: "Koduor and Company Ltd",
    start: "May 2024",
    end: "Aug 2024",
    points: [
      "Built components for a freelancer mobile platform with 5,000+ users",
      "Contributed to an internal ERP for resource planning",
      "Implemented core features of an internal ticketing tool",
    ],
  },
  {
    title: "Software engineering intern",
    company: "CyberTap",
    start: "Jan 2024",
    end: "Mar 2024",
    points: [
      "Built a secure authentication system",
      "Developed APIs serving 50,000+ requests a day",
      "Raised backend test coverage from 60% to 90% with Pytest",
    ],
  },
];

export const certifications = [
  { title: "Software Engineering", issuer: "Moringa School", year: "2024" },
  { title: "Certified Full Stack Developer Curriculum", issuer: "freeCodeCamp", year: "2025" },
  { title: "Backend Development and APIs", issuer: "freeCodeCamp", year: "2024" },
  { title: "Relational Database", issuer: "freeCodeCamp", year: "2024" },
  { title: "PHP and cPanel Deployment", issuer: "Coursera", year: "2024" },
  { title: "TypeScript Fundamentals", issuer: "freeCodeCamp", year: "2023" },
];

// Grouped skills for the Skills section. Only tools already listed on the old site or used in the projects above.
export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend development", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS", "Vite"] },
  { group: "Backend development", items: ["Laravel", "PHP", "Python", "Flask", "FastAPI", "Node.js"] },
  { group: "Databases", items: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "Supabase", "Redis"] },
  { group: "APIs and integrations", items: ["REST APIs", "M-Pesa Daraja", "Paystack", "Claude API", "WebSockets"] },
  { group: "Tools and deployment", items: ["Git and GitHub", "Docker", "Postman", "Railway", "Netlify", "cPanel"] },
];

// Core stack shown in the hero.
export const coreStack = ["React", "TypeScript", "Laravel", "Python", "PostgreSQL"];

// Projects shown in the Work index, in order. Those with a case study open into one.
export const selectedWork = ["docintel", "kibo", "hostels", "ticketing", "aceoffades"];

type Point = { id: string; title: string; body: string; metricLabel: string; metric: string; x: number; y: number };

// Case-study infographics. Each point is a hotspot on that project's terrain.
// Every figure here comes from the project's own code or write-up.
export const caseStudies: Record<string, { terrain: string; points: Point[] }> = {
  docintel: {
    terrain: "/terrain-a.webp",
    points: [
      { id: "01", title: "Source evidence", body: "Every finding links back to the passage it came from, highlighted in the original file.", metricLabel: "File types", metric: "4", x: 22, y: 26 },
      { id: "02", title: "Findings and deadlines", body: "Claude reads long documents and pulls out risks, decisions and deadlines. Deadlines can become reminders.", metricLabel: "Model", metric: "Claude", x: 58, y: 64 },
      { id: "03", title: "Related documents", body: "Embeddings stored in PostgreSQL with pgvector make it possible to search and compare related documents.", metricLabel: "Vector search", metric: "pgvector", x: 80, y: 22 },
    ],
  },
  kibo: {
    terrain: "/terrain-b.webp",
    points: [
      { id: "01", title: "Checkout", body: "The total is fixed when tickets are reserved, and each payment attempt is saved before Paystack is called.", metricLabel: "Currency", metric: "KES", x: 24, y: 34 },
      { id: "02", title: "QR tickets", body: "Every seat gets its own ticket with a QR code and a PDF. The code is stored as a hash, never shown in lists.", metricLabel: "Tickets", metric: "1 per seat", x: 52, y: 70 },
      { id: "03", title: "At the door", body: "Door staff scan tickets on their phones, and organizers sign in with two-step verification.", metricLabel: "Organizer sign-in", metric: "2-step", x: 78, y: 28 },
    ],
  },
  hostels: {
    terrain: "/terrain-c.webp",
    points: [
      { id: "01", title: "Search and booking", body: "Students search for accommodation and book a room, with photos that load as they scroll.", metricLabel: "Page load time", metric: "\u221250%", x: 30, y: 58 },
      { id: "02", title: "M-Pesa payments", body: "Bookings are paid through the M-Pesa API.", metricLabel: "Payments", metric: "M-Pesa", x: 66, y: 30 },
      { id: "03", title: "Secure sign-in", body: "JWT sign-in with role-based access keeps student and admin areas apart.", metricLabel: "Access", metric: "Role-based", x: 84, y: 70 },
    ],
  },
};

// Your icon collection, matched to stack names. Items without an icon show as text only.
export const stackIcons: Record<string, string> = {
  React: "/React.png",
  TypeScript: "/Typescript.png",
  JavaScript: "/javascript.png",
  Flask: "/flask.png",
  PostgreSQL: "/postgresql.png",
  MySQL: "/mysql.png",
  Laravel: "/laravel.png",
  PHP: "/php.png",
  Python: "/python.png",
  Vite: "/vite.png",
  HTML: "/Html.png",
  MongoDB: "/mongodb.png",
  Supabase: "/supabase.png",
  "Git and GitHub": "/github.png",
  Postman: "/postman.png",
  "REST APIs": "/restful-api.png",
  "Node.js": "/Node.png",
  Docker: "/docker.png",
  CSS: "/Css.png",
};
