import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import CaseFlow from "@/components/CaseFlow";
import TechIcon from "@/components/TechIcon";
import { caseStudies, flows, person, projectOrder, projects } from "@/content/site";
import { SITE_URL, projectUrl } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  const title = `${p.title}: ${p.summary.replace(/\.$/, "")}`;
  const image = { url: `/og/${p.slug}.png`, width: 1200, height: 630, alt: `${p.title}, a project by ${person.name}` };
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: projectUrl(p.slug) },
    openGraph: { type: "article", url: projectUrl(p.slug), title, description: p.summary, images: [image] },
    twitter: { card: "summary_large_image", title, description: p.summary, images: [image.url] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();

  const order = projectOrder();
  const i = order.indexOf(p.slug);
  const prev = find(order[(i - 1 + order.length) % order.length])!;
  const next = find(order[(i + 1) % order.length])!;
  const study = caseStudies[p.slug];
  const flow = flows[p.slug];
  const url = `${SITE_URL}${projectUrl(p.slug)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: p.title,
        headline: p.summary,
        description: p.overview,
        url,
        image: `${SITE_URL}${p.image}`,
        dateCreated: p.year,
        keywords: p.stack.join(", "),
        creativeWorkStatus: p.status,
        creator: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(p.live ? { sameAs: [p.live] } : {}),
      },
    ],
  };

  return (
    <>
      <a className="skip" href="#project">
        Skip to project
      </a>
      <TopBar home={false} />
      <main id="project" className="pp">
        <nav className="pp-crumbs" aria-label="Breadcrumb">
          <ol role="list">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/#work">Work</a>
            </li>
            <li aria-current="page">{p.title}</li>
          </ol>
        </nav>

        <header className="pp-head" id="top">
          <div className="pp-title">
            <h1>{p.title}</h1>
            <p className="pp-lead">{p.summary}</p>
            <div className="pp-actions">
              {p.live && (
                <a className="pp-btn solid" href={p.live} target="_blank" rel="noopener noreferrer">
                  Visit live site<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.code && (
                <a className="pp-btn" href={p.code} target="_blank" rel="noopener noreferrer">
                  View code<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
          <dl className="pp-facts">
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className="index-status" data-status={p.status}>
                  {p.status}
                </span>
              </dd>
            </div>
            {p.focus ? (
              <div>
                <dt>My focus</dt>
                <dd>{p.focus}</dd>
              </div>
            ) : (
              <div>
                <dt>Type</dt>
                <dd>{p.kind === "Client" ? "Client work" : "Product"}</dd>
              </div>
            )}
          </dl>
        </header>

        <figure className="pp-shot glass-frame">
          <img src={p.image} alt={`Screenshot of ${p.title}`} width={1600} height={1000} fetchPriority="high" />
        </figure>

        <div className="pp-body">
          <section className="pp-section" aria-labelledby="pp-overview">
            <h2 id="pp-overview">Overview</h2>
            <p>{p.overview}</p>
          </section>
          {!flow && (
          <section className="pp-section" aria-labelledby="pp-challenge">
            <h2 id="pp-challenge">The challenge</h2>
            <p>{p.challenge}</p>
          </section>
          )}
          <section className="pp-section" aria-labelledby="pp-approach">
            <h2 id="pp-approach">{flow ? "My part" : "Approach"}</h2>
            <p>{p.approach}</p>
          </section>
          {!flow && (
          <section className="pp-section" aria-labelledby="pp-highlights">
            <h2 id="pp-highlights">Highlights</h2>
            <ul className="pp-list" role="list">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
          )}

          {study && (
            <section className="pp-section pp-wide" aria-labelledby="pp-close">
              <h2 id="pp-close">{flow ? "What I worked on" : "A closer look"}</h2>
              <div className="pp-terrain" style={{ backgroundImage: `url(${study.terrain})` }}>
                <ul className="pp-points" role="list">
                  {study.points.map((pt) => (
                    <li key={pt.id}>
                      <h3>{pt.title}</h3>
                      <p>{pt.body}</p>
                      <p className="pp-metric">
                        <span>{pt.metricLabel}</span>
                        <strong>{pt.metric}</strong>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {flow && (
            <section className="pp-section pp-wide" aria-labelledby="pp-flow">
              <h2 id="pp-flow">When things go wrong</h2>
              <CaseFlow flow={flow} />
            </section>
          )}

          <section className="pp-section pp-wide" aria-labelledby="pp-stack">
            <h2 id="pp-stack">Built with</h2>
            <ul className="pp-stack" role="list">
              {p.stack.map((name) => (
                <li key={name}>
                  <TechIcon name={name} />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav className="pp-next" aria-label="More projects">
          <a href={projectUrl(prev.slug)} rel="prev">
            <span>Previous project</span>
            {prev.title}
          </a>
          <a href={projectUrl(next.slug)} rel="next">
            <span>Next project</span>
            {next.title}
          </a>
        </nav>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
