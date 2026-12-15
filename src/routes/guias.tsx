import { createFileRoute } from "@tanstack/react-router";
import guiasCss from "../guias.css?url";
import { Arrow, GUIA_FONTS, GuiaChrome, WaIcon } from "@/components/guias/GuiaChrome";
import { GUIAS, SITE, wa } from "@/lib/guias/data";

const TITLE = "Guias de LLC nos EUA para brasileiros: custos, EIN, estados e banco | DestravaUSA";
const DESCRIPTION =
  "Respostas diretas, com números: quanto custa abrir e manter uma LLC, como sai o EIN sem SSN, qual estado escolher, Form 5472 e conta no banco morando no Brasil.";
const WA_MSG = "Oi Eduardo, vi os guias no site e quero abrir minha LLC.";

export const Route = createFileRoute("/guias")({
  component: GuiasIndex,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Guias de LLC nos EUA para brasileiros" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: `${SITE}/guias` },
      { name: "theme-color", content: "#05142A" },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/guias` },
      { rel: "stylesheet", href: GUIA_FONTS },
      { rel: "stylesheet", href: guiasCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias de LLC nos EUA para brasileiros",
          itemListElement: GUIAS.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: g.title,
            url: `${SITE}/${g.slug}`,
          })),
        }),
      },
    ],
  }),
});

function GuiasIndex() {
  const href = wa(WA_MSG);
  return (
    <GuiaChrome waMsg={WA_MSG} current="guias">
      <section className="hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Você está em">
            <a href="/">Início</a>
            <span aria-hidden="true">/</span>
            <span>Guias</span>
          </nav>
          <h1>Guias de LLC nos EUA, com os números na frente</h1>
          <p className="answer">
            Cada guia responde uma pergunta só: quanto custa, quanto demora, qual estado, o que
            declarar e como abrir a conta. Os valores são os que a DestravaUSA cobra hoje, a partir
            de US$ 390 com a taxa do estado.
          </p>
          <div className="row">
            <a className="btn btn-gold" href={href}>
              <WaIcon />
              Tirar minha dúvida no WhatsApp
            </a>
            <p className="proof">
              <b>Mais de 200 empresas abertas</b> para brasileiros.
              <br />
              LLC pronta em 4 a 8 dias úteis.
            </p>
          </div>
        </div>
      </section>

      <div className="list">
        <div className="wrap">
          <ol>
            {GUIAS.map((g) => (
              <li key={g.slug}>
                <a href={`/${g.slug}`}>
                  <h2>{g.title}</h2>
                  <Arrow />
                  <p>{g.description}</p>
                </a>
              </li>
            ))}
            <li>
              <a href="/guia-mercury">
                <h2>Guia Mercury: a aplicação campo por campo</h2>
                <Arrow />
                <p>
                  O que escrever em cada campo da aplicação da Mercury e os erros que mais causam
                  recusa, para quem mora no Brasil, em Portugal ou em outro país.
                </p>
              </a>
            </li>
          </ol>
        </div>
      </div>

      <section className="final">
        <div className="wrap">
          <h2>Não achou a sua pergunta?</h2>
          <p>Manda no WhatsApp. O Eduardo responde em português e passa o total do seu caso antes de qualquer pagamento.</p>
          <a className="btn btn-gold" href={href}>
            <WaIcon />
            Perguntar ao Eduardo
          </a>
          <a className="tel" href={href}>
            +1 (857) 292-4040
          </a>
        </div>
      </section>
    </GuiaChrome>
  );
}
