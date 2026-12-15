import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import homeCss from "../home.css?url";
import { HOME_HTML } from "@/lib/home-markup";
import { initHome } from "@/lib/home-behavior";

const SITE_URL = "https://destravausa.com/";
const TITLE = "Abrir LLC nos EUA em português | DestravaUSA";
const DESCRIPTION =
  "Abra sua LLC nos EUA em 4 a 8 dias úteis, morando aqui ou no Brasil. Pacotes a partir de US$ 390 com a taxa do estado, EIN, agente registrado e Área do cliente, em português pelo WhatsApp.";

const FAQS = [
  {
    "q": "Quanto fica no total?",
    "a": "Em Wyoming, US$ 390 no Essencial, US$ 590 no Pronto pra Vender e US$ 890 no VIP, já com a taxa de registro do estado. Em outro estado o valor muda só pela diferença da taxa, e a gente te passa o total antes de você pagar."
  },
  {
    "q": "Qual a diferença entre os pacotes?",
    "a": "O Essencial abre a empresa e entrega EIN, Operating Agreement e agente registrado. O Pronto pra Vender soma endereço comercial, lease agreement e apoio na abertura da conta. O VIP soma o primeiro ano de manutenção e prioridade no atendimento."
  },
  {
    "q": "Quanto custa manter por ano?",
    "a": "US$ 160 do nosso serviço mais o que o estado cobra por ano. Valores aproximados: Wyoming US$ 60 de annual report, Flórida US$ 138,75 de annual report, Delaware US$ 300 de imposto anual. Novo México não cobra annual report."
  },
  {
    "q": "Preciso ir aos EUA ou ter visto?",
    "a": "Não. É tudo remoto, sem visto, green card ou viagem. Estrangeiro pode ser dono de 100% de uma LLC."
  },
  {
    "q": "Vou pagar imposto nos EUA?",
    "a": "A LLC repassa o resultado pro dono. Em muitos casos de não residente sem atividade nos EUA não há imposto federal de renda, mas o Form 5472 é obrigatório todo ano. Cada caso é diferente: vale falar com um contador sobre o seu."
  },
  {
    "q": "Consigo abrir conta no banco?",
    "a": "Preparamos a documentação e a aplicação no Mercury, Relay ou Wise, que aceitam empresas de não residentes. A aprovação final é sempre do banco."
  },
  {
    "q": "Como eu pago?",
    "a": "Por Pix ou Zelle."
  }
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#05142A" },
      { name: "google-site-verification", content: "ysq-2uWp5ZjAgxxuKlFuBslavaAjofgAkGykNY-ZE_M" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      { rel: "stylesheet", href: homeCss },
      { rel: "preload", as: "image", href: "/home/escritorio.jpg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "DestravaUSA",
          url: SITE_URL,
          telephone: "+1-857-292-4040",
          inLanguage: "pt-BR",
          areaServed: ["US", "BR"],
          description: DESCRIPTION,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
});

function Index() {
  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = "smooth";
    const dispose = initHome();
    return () => {
      html.style.scrollBehavior = "";
      dispose?.();
    };
  }, []);
  return <div className="home" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: HOME_HTML }} />;
}
