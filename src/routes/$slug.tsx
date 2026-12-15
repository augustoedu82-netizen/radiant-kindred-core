import { createFileRoute, notFound } from "@tanstack/react-router";
import guiasCss from "../guias.css?url";
import { Arrow, GUIA_FONTS, GuiaChrome, WaIcon } from "@/components/guias/GuiaChrome";
import { GUIAS, SITE, UPDATED_ISO, UPDATED_LABEL, guiaBySlug, wa } from "@/lib/guias/data";

// Template único dos guias. O conteúdo vem de src/lib/guias/data.ts.
export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    if (!guiaBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const g = guiaBySlug(params.slug);
    if (!g) return {};
    const url = `${SITE}/${g.slug}`;
    const org = { "@type": "Organization", name: "DestravaUSA", url: `${SITE}/` };
    return {
      meta: [
        { title: g.metaTitle },
        { name: "description", content: g.description },
        { property: "og:title", content: g.title },
        { property: "og:description", content: g.description },
        { property: "og:type", content: "article" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:url", content: url },
        { name: "twitter:title", content: g.title },
        { name: "twitter:description", content: g.description },
        { name: "theme-color", content: "#05142A" },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "stylesheet", href: GUIA_FONTS },
        { rel: "stylesheet", href: guiasCss },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            inLanguage: "pt-BR",
            dateModified: UPDATED_ISO,
            mainEntityOfPage: url,
            author: org,
            publisher: org,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: g.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: "Guias", item: `${SITE}/guias` },
              { "@type": "ListItem", position: 3, name: g.short, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: GuiaPage,
});

function GuiaPage() {
  const { slug } = Route.useLoaderData();
  const g = guiaBySlug(slug)!;
  const href = wa(g.waMsg);
  const related = g.related.map((s) => GUIAS.find((x) => x.slug === s)).filter((x) => !!x);
  const first = g.sections[0]!;
  const rest = g.sections.slice(1);

  return (
    <GuiaChrome waMsg={g.waMsg}>
      <section className="hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Você está em">
            <a href="/">Início</a>
            <span aria-hidden="true">/</span>
            <a href="/guias">Guias</a>
            <span aria-hidden="true">/</span>
            <span>{g.kicker}</span>
          </nav>
          <div className="cols">
            <div>
              <h1>{g.title}</h1>
              <p className="answer">{g.answer}</p>
              <div className="row">
                <a className="btn btn-gold" href={href}>
                  <WaIcon />
                  {g.cta}
                </a>
                <p className="proof">
                  <b>Mais de 200 empresas abertas</b> para brasileiros.
                  <br />
                  Atendimento em português, direto com o Eduardo.
                </p>
              </div>
            </div>
            <dl className="facts">
              {g.facts.map((f) => (
                <div key={f.k}>
                  <dt>{f.v}</dt>
                  <dd>{f.k}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="body">
        <div className="wrap">
          <article>
            <section>
              <h2>{first.h}</h2>
              <div className="prose" dangerouslySetInnerHTML={{ __html: first.html }} />
            </section>

            <div className="band">
              <div>
                <h3>Quer o valor fechado do seu caso?</h3>
                <p>Você fala direto com o Eduardo e sabe o total antes de pagar.</p>
              </div>
              <a className="btn btn-gold" href={href}>
                <WaIcon />
                Chamar no WhatsApp
              </a>
            </div>

            {rest.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}

            <section>
              <h2>{g.steps.h}</h2>
              <ol className="steps">
                {g.steps.items.map((s) => (
                  <li key={s.t}>
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2>Perguntas rápidas</h2>
              <div className="faq">
                {g.faqs.map((f) => (
                  <details key={f.q}>
                    <summary>
                      {f.q}
                      <i aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section>
              <h2>Leia também</h2>
              <nav className="more" aria-label="Guias relacionados">
                {related.map((r) => (
                  <a key={r.slug} href={`/${r.slug}`}>
                    {r.short}
                    <Arrow />
                  </a>
                ))}
              </nav>
            </section>

            <p className="meta">
              Atualizado em {UPDATED_LABEL}. Escrito pela DestravaUSA, assessoria que abre LLC para
              brasileiros nos 50 estados. Conteúdo informativo: não substitui contador ou advogado.
            </p>
          </article>

          <aside aria-label="Pacotes">
            <div className="card">
              <small>LLC pronta, com EIN</small>
              <p className="price">US$ 390</p>
              <p className="sub">uma vez só, em Wyoming, com a taxa do estado incluída</p>
              <ul>
                {["Registro da LLC no estado", "EIN, o número fiscal no IRS", "Operating Agreement", "Agente registrado por 1 ano", "4 a 8 dias úteis, sem viagem"].map(
                  (t) => (
                    <li key={t}>
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="m4.5 10.4 3.4 3.4 7.6-8" />
                      </svg>
                      {t}
                    </li>
                  ),
                )}
              </ul>
              <a className="btn btn-gold btn-block" href={href}>
                <WaIcon />
                Falar com o Eduardo
              </a>
              <p className="who">Pix ou Zelle. Você sabe o total antes de pagar.</p>
            </div>
          </aside>
        </div>
      </div>

      <section className="final">
        <div className="wrap">
          <h2>Sua LLC aberta em 4 a 8 dias úteis</h2>
          <p>Manda uma mensagem contando o seu caso. O Eduardo responde em português e passa o total antes de qualquer pagamento.</p>
          <a className="btn btn-gold" href={href}>
            <WaIcon />
            {g.cta}
          </a>
          <a className="tel" href={href}>
            +1 (857) 292-4040
          </a>
        </div>
      </section>
    </GuiaChrome>
  );
}
