import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCheck,
  CreditCard,
  FileCheck2,
  Globe2,
  HardHat,
  Landmark,
  Mail,
  MapPin,
  Quote,
  Receipt,
  ShieldCheck,
  Timer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import heroVideo from "@/assets/hero/hero-eduardo.mp4";
import heroVideoPoster from "@/assets/hero/hero-eduardo-poster.jpg";
import storyBucket from "@/assets/story-bucket.jpg";
import storyTruck from "@/assets/story-truck.jpg";
import storyLadder from "@/assets/story-ladder.jpg";
import testimonialJuan from "@/assets/testimonials/testimonial-juan.mp4";
import testimonialJuanPoster from "@/assets/testimonials/testimonial-juan-poster.jpg";
import testimonialDouglas from "@/assets/testimonials/testimonial-douglas.mp4";
import testimonialDouglasPoster from "@/assets/testimonials/testimonial-douglas-poster.jpg";
import testimonialOsvaldo from "@/assets/testimonials/testimonial-osvaldo.mp4";
import testimonialOsvaldoPoster from "@/assets/testimonials/testimonial-osvaldo-poster.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "DestravaUSA | Sua empresa nos EUA, aberta do jeito certo" },
      {
        name: "description",
        content:
          "Abertura de LLC nos EUA para brasileiros no Brasil, em Portugal ou nos Estados Unidos. Registro, EIN, endereço americano, agente registrado e apoio bancário. Sem visto, sem SSN, 100% em português.",
      },
      {
        property: "og:title",
        content: "DestravaUSA | Sua empresa nos EUA, aberta do jeito certo",
      },
      {
        property: "og:description",
        content:
          "Abertura de LLC nos EUA para brasileiros no Brasil, em Portugal ou nos Estados Unidos. Registro, EIN, endereço americano, agente registrado e apoio bancário. Sem visto, sem SSN, 100% em português.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const WHATSAPP_BASE = "https://wa.me/18572924040";
const WHATSAPP = `${WHATSAPP_BASE}?text=${encodeURIComponent("Olá! Quero abrir minha empresa nos EUA. Meu negócio é: ")}`;

const steps = [
  { n: "1", t: "Diagnóstico e contrato", d: "Entendemos seu objetivo, indicamos o estado certo e formalizamos tudo em contrato digital." },
  { n: "2", t: "Documentos", d: "Passaporte ou CNH, comprovante de endereço e três opções de nome. Dez minutos do seu dia." },
  { n: "3", t: "Registro no estado", d: "Protocolamos a LLC e acompanhamos até a aprovação oficial." },
  { n: "4", t: "EIN e banco", d: "Solicitamos o número fiscal americano no IRS e preparamos sua aplicação bancária. Empresa pronta para operar." },
];

const states = [
  { name: "Wyoming", tag: "Mais escolhido", d: "Registro rápido, privacidade dos sócios e manutenção anual baixa. O padrão para quem opera de fora." },
  { name: "Novo México", tag: "Sem annual report", d: "Manutenção mínima. Bom para quem começa enxuto." },
  { name: "Flórida", tag: "Operação real", d: "Para quem vende, contrata ou tem presença física nos EUA." },
  { name: "Delaware", tag: "Investimento", d: "Padrão de startups que vão buscar investidor americano." },
];

const ALL_US_STATES = [
  "Alabama", "Alasca", "Arizona", "Arkansas", "Califórnia", "Colorado", "Connecticut", "Delaware",
  "Flórida", "Geórgia", "Havaí", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "Nova Hampshire", "Nova Jersey", "Novo México",
  "Nova York", "Carolina do Norte", "Dakota do Norte", "Ohio", "Oklahoma", "Oregon", "Pensilvânia",
  "Rhode Island", "Carolina do Sul", "Dakota do Sul", "Tennessee", "Texas", "Utah", "Vermont",
  "Virgínia", "Washington", "Virgínia Ocidental", "Wisconsin", "Wyoming",
];

const includes = [
  { icon: Building2, t: "Abertura da LLC", d: "Articles of Organization registrados no estado e Operating Agreement pronto para os bancos." },
  { icon: FileCheck2, t: "EIN (número fiscal)", d: "O CNPJ americano da sua empresa, solicitado junto ao IRS. Incluído no serviço." },
  { icon: Mail, t: "Endereço nos EUA", d: "Endereço comercial com correspondência digitalizada." },
  { icon: ShieldCheck, t: "Registered agent", d: "Agente registrado por 12 meses, exigido por lei em todos os estados." },
  { icon: Landmark, t: "Apoio bancário", d: "Aplicação preparada para Mercury, Relay, Wise e Payoneer." },
  { icon: Receipt, t: "Compliance anual", d: "Avisamos os prazos do Annual Report e do Form 5472, obrigatório mesmo sem faturamento." },
];

const audiences = [
  {
    icon: HardHat,
    tag: "Já mora nos EUA",
    t: "Construção, limpeza e serviços",
    d: "Construtora grande não contrata pessoa física. Com LLC e EIN você emite invoice, faz seguro, assina contrato direto e para de depender de quem repassa o serviço.",
  },
  {
    icon: Building2,
    tag: "Empreende do Brasil ou de Portugal",
    t: "E-commerce, infoprodutos, SaaS, agências e investidores",
    d: "Venda para o mundo, receba em dólar e opere com conta empresarial americana. Estrutura internacional sem visto, sem viagem e declarada no seu país.",
  },
];

const banks = ["Mercury", "Relay", "Wise", "Payoneer", "Revolut", "Lili"];

const offerFeatures = [
  "Abertura da LLC no estado escolhido",
  "EIN (número fiscal americano) incluído",
  "Registered agent por 12 meses",
  "Operating agreement e documentos oficiais",
  "Endereço comercial nos EUA",
  "Aplicação bancária assistida (Mercury, Relay, Wise, Payoneer)",
  "Calendário de obrigações anuais",
  "Atendimento em português no WhatsApp e no Portal do Cliente",
];

const stateFit = [
  { name: "Wyoming", fit: "Operar a partir do Brasil ou de Portugal", upkeep: "Baixa" },
  { name: "Novo México", fit: "Começar enxuto", upkeep: "Mínima" },
  { name: "Flórida", fit: "Presença física nos EUA", upkeep: "Média" },
  { name: "Delaware", fit: "Captar investimento", upkeep: "Alta" },
];

const videoTestimonials = [
  {
    src: testimonialJuan,
    poster: testimonialJuanPoster,
    name: "Juan Ramirez",
    role: "Pintura · Rhode Island",
    quote: "Abriu a empresa de pintura em Rhode Island com agilidade e suporte do início ao fim.",
  },
  {
    src: testimonialDouglas,
    poster: testimonialDouglasPoster,
    name: "Douglas",
    role: "Drywall · Massachusetts",
    quote: "Estava prestes a perder um serviço de drywall em Massachusetts por falta da LLC. A empresa saiu a tempo e o trabalho foi salvo.",
  },
  {
    src: testimonialOsvaldo,
    poster: testimonialOsvaldoPoster,
    name: "Osvaldo",
    role: "Pintura · Boston",
    quote: "Empresa de pintura em Boston aberta rápido e sem complicação.",
  },
];

const testimonials = [
  {
    n: "Martinelli & Co LLC",
    r: "E-commerce global",
    q: "Criei minha empresa em Wyoming para operar no e-commerce global. O Eduardo fez todo o processo comigo, do registro até o fim do processo, e foi o menor custo que encontrei para abrir LLC nos EUA.",
  },
  {
    n: "Juan Arango Ramirez",
    r: "Juan Services LLC",
    q: "Tenho uma empresa de pintura e construção em Massachusetts. O Eduardo me ajudou do início ao fim: da criação da LLC ao annual report. Tudo em português e sem dor de cabeça.",
  },
  {
    n: "Lucas Ferreira",
    r: "Pintura e Construção · Framingham, MA",
    q: "Mano, salvou demais real. Eu tava há meses enrolando pra abrir a empresa de pintura porque o pessoal aqui cobrava um absurdo e falava um monte de coisa que só confundia. Fechei com vocês e foi rápido demais, sem dor de cabeça. Saiu tudo de boa, já abri a conta no banco e tô pegando trampo maior sem medo. Valeu mesmo, atendimento 10/10!",
  },
  {
    n: "Rodrigo Mendes",
    r: "Framing / Construção · Orlando, FL",
    q: "Passando pra agradecer pelo trampo! Quem rala no trecho o dia todo não tem paciência nem tempo pra ficar quebrando a cabeça com papelada em inglês. Vocês desenrolaram tudo direto ao ponto. Agora tô fechando subcontrato direto com construtora grande com a LLC redondinha. Podem confiar, o trampo dos caras é diferenciado.",
  },
  {
    n: "Camila Duarte",
    r: "House Cleaning · New Jersey",
    q: "Gente, eu tinha muito receio de mexer com isso de empresa, achava que era super difícil e caro. Uma amiga me passou o contato de vocês e me ajudaram em tudo, tiraram todas as minhas dúvidas com a maior paciência do mundo no zap. Já tô com a LLC bonitinha, passando muito mais moral pras clientes e organizando minhas coisas. Obrigada de verdade!",
  },
  {
    n: "Rafael Fontes",
    r: "Leilões & Flip · São Paulo",
    q: "Galera, vim pelo feedback de um parceiro que já faz flip de carro aí nos EUA e me indicou vocês. Meu objetivo era entrar de cabeça nos leilões americanos (Copart, Manheim), mas travei porque sem LLC não libera cadastro nem a pau. O suporte de vocês foi absurdo, saiu tudo no prazo certinho. Conta aprovada, documentação ok e os primeiros lances já tão rolando!",
  },
  {
    n: "Matheus Rocha",
    r: "Leilões & Flip · Curitiba",
    q: "Cara, processo muito liso. Eu tava querendo começar a arrematar lote em leilão nos Estados Unidos pra revender e fazer flip, mas tava perdidinho na parte burocrática de como operar legalizado daqui. Falei com o time, eles resolveram a abertura e os documentos sem frescura nenhuma. Já tô com acesso liberado nos leilões pra dar lance. Valeu a indicação, recomendo forte.",
  },
  {
    n: "Thiago Siqueira",
    r: "E-commerce / Venda Internacional · Belo Horizonte",
    q: "Fala meu irmão! Só passando pra dar o feedback: consegui aprovar o Stripe e o Shopify Payments de primeira com a documentação da LLC que vocês abriram. Quem vende online sabe o pesadelo que é levar bloqueio em gateway de pagamento no Brasil. Com a estrutura americana tá rodando liso, sem estresse de checkout caindo. Trampo impecável!",
  },
];

const faqs = [
  {
    q: "Quanto custa?",
    a: "O valor é fechado e depende do estado e da estrutura do seu negócio. Apresentamos tudo no diagnóstico pelo WhatsApp, com a taxa oficial do estado discriminada, antes de qualquer pagamento.",
  },
  {
    q: "A LLC me dá visto ou permissão para morar nos EUA?",
    a: "Não. A LLC é uma empresa, não um processo imigratório. Ela serve para quem quer operar, faturar e ter conta bancária empresarial nos EUA.",
  },
  {
    q: "Preciso ir aos EUA ou ter visto?",
    a: "Não. Todo o processo é remoto e não exige visto, green card ou viagem. Estrangeiros não residentes podem ser donos de 100% de uma LLC.",
  },
  {
    q: "Vou pagar imposto nos EUA?",
    a: "A LLC é uma empresa de repasse (pass-through): o resultado é tributado nos sócios, não na empresa. Para não residentes sem atividade nos EUA, em muitos casos não há imposto federal de renda. A declaração informativa anual (Form 5472) é obrigatória mesmo sem lucro. No Brasil ou em Portugal, a empresa deve ser declarada; converse com seu contador sobre o seu caso.",
  },
  {
    q: "Em quanto tempo a empresa fica pronta?",
    a: "Em Wyoming o registro costuma sair em 1 dia útil. Com o EIN emitido pelo IRS, o processo completo leva em média de 4 a 8 dias úteis, conforme o estado e a fila do IRS.",
  },
  {
    q: "Consigo abrir conta bancária de verdade?",
    a: "Sim. Preparamos a documentação e a aplicação em bancos e fintechs que aceitam empresas de não residentes, de forma remota. A aprovação final é sempre do banco.",
  },
  {
    q: "Moro em Portugal. Posso abrir?",
    a: "Sim. O processo é o mesmo, 100% remoto, com passaporte. Para a parte fiscal em Portugal, oriente-se com um contabilista certificado.",
  },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="soft-card overflow-hidden transition-colors duration-300 hover:bg-accent/60">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold"
      >
        {q}
        <ArrowRight
          className={`size-4 shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-90" : ""}`}
        />
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight sm:text-lg">
          <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Globe2 className="size-4" />
          </span>
          Destrava<span className="text-primary">USA</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a className="transition-colors hover:text-primary" href="#historia">Minha história</a>
          <a className="transition-colors hover:text-primary" href="#como-funciona">Como funciona</a>
          <a className="transition-colors hover:text-primary" href="#servicos">Serviços</a>
          <a className="transition-colors hover:text-primary" href="#estados">Estados</a>
          <a className="transition-colors hover:text-primary" href="#planos">Investimento</a>
          <a className="transition-colors hover:text-primary" href="#faq">Dúvidas</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="/entrar" className="btn-ghost whitespace-nowrap !px-3 !py-2.5 !text-sm sm:!px-4">
            <span className="sm:hidden">Entrar</span>
            <span className="hidden sm:inline">Área do cliente</span>
          </a>
          <a href={WHATSAPP} className="btn-primary whitespace-nowrap !px-3 !py-2.5 !text-sm sm:!px-5">
            Falar<span className="hidden sm:inline"> com consultor</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function OtherStatePicker() {
  const [otherState, setOtherState] = useState("");
  const waHref = otherState
    ? `${WHATSAPP_BASE}?text=${encodeURIComponent(`Olá! Quero abrir uma LLC em ${otherState}. Meu negócio é: `)}`
    : WHATSAPP;

  return (
    <div className="surface-card mt-8 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h3 className="font-display text-lg font-bold">Seu estado não está na lista?</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          Abrimos LLC nos 50 estados americanos. Escolha o estado e fale com um consultor.
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Select value={otherState} onValueChange={setOtherState}>
          <SelectTrigger className="w-full bg-card sm:w-56">
            <SelectValue placeholder="Escolha um estado" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {ALL_US_STATES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <a href={waHref} className="btn-primary justify-center sm:w-auto">
          Consultar <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  );
}

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) {
      v.currentTime = 0;
      void v.play();
    }
    setMuted(next);
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink">
      <video
        ref={ref}
        src={heroVideo}
        poster={heroVideoPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Eduardo, fundador da Destrava USA, explica como abrir uma LLC nos EUA sem documento americano"
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggleSound}
        className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-ink"
      >
        {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
        {muted ? "Ativar som" : "Som ligado"}
      </button>
    </div>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen">
      <div role="note" className="border-b border-border bg-surface px-5 py-2 text-center text-xs leading-snug text-muted-foreground sm:text-sm">
        A Destrava USA é uma assessoria privada de suporte administrativo B2B, sem afiliação com
        órgãos governamentais dos EUA. Não prestamos aconselhamento jurídico.
      </div>
      <Nav />

      {/* Hero */}
      <section className="hero-glow relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <span className="eyebrow">Assessoria em LLC para brasileiros</span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.06] sm:text-5xl lg:text-[3.4rem]">
              Sua empresa nos <span className="text-primary">EUA</span>. Aberta certo, da primeira vez.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Registro da LLC, EIN, endereço americano e apoio na conta bancária. Você opera do Brasil,
              de Portugal ou dos Estados Unidos, sem visto, sem SSN e sem papelada em inglês.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={WHATSAPP} className="btn-primary">
                Quero abrir minha LLC <ArrowRight className="size-4" />
              </a>
              <a href="#como-funciona" className="btn-ghost">Ver como funciona</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Sem visto ou viagem", "Sem SSN ou ITIN", "Contrato assinado", "Atendimento direto com o fundador"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4 text-primary" /> {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="group relative">
            <div className="soft-card mx-auto max-w-[360px] overflow-hidden p-3 transition-shadow duration-300 hover:shadow-card sm:p-4">
              <HeroVideo />
            </div>
            <div className="surface-card absolute -bottom-6 left-2 flex items-center gap-3 px-4 py-3 transition-transform duration-300 hover:-translate-y-1 sm:left-6">
              <span className="grid size-9 place-items-center rounded-full bg-accent text-primary">
                <Timer className="size-4" />
              </span>
              <div className="text-sm">
                <p className="font-semibold">EIN emitido pelo IRS</p>
                <p className="text-xs text-muted-foreground">Pronto para faturar em dólar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-border bg-surface">
        <Reveal className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
          {[
            ["4 a 8 dias úteis", "Prazo médio até o EIN"],
            ["1 consultor", "Do contrato à conta bancária"],
            ["100%", "Remoto e em português"],
          ].map(([k, v]) => (
            <div key={v} className="text-center sm:text-left">
              <p className="font-display text-3xl font-extrabold text-primary">{k}</p>
              <p className="mt-1 text-sm text-muted-foreground">{v}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Para quem é */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Pra quem é</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Para quem já fatura ou está pronto para faturar em dólar
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {audiences.map((a) => (
              <article
                key={a.t}
                className="surface-card group p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-glow"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <a.icon className="size-6" />
                </span>
                <span className="mt-5 block w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                  {a.tag}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{a.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Minha história */}
      <section id="historia" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Quem está por trás da DestravaUSA</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Aprendi na obra, não no Google
            </h2>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div className="space-y-5 text-muted-foreground">
              <p className="leading-relaxed">
                Cheguei aos Estados Unidos com <strong className="text-foreground">18 anos</strong>, sem
                inglês fluente e sem contatos. Trabalhei no que apareceu, inclusive traduzindo instruções
                para outros brasileiros subcontratados em uma empresa americana de pintura, recebendo por hora.
              </p>
              <p className="leading-relaxed">
                O dono da empresa, um contractor americano, me deu a chance de assumir o negócio. Foi ele
                quem me ensinou a abrir minha própria LLC, numa época em que eu via gente cobrando
                <strong className="text-foreground"> US$ 500</strong> só pelo registro.
              </p>
              <p className="leading-relaxed">
                Daí em diante, passei a abrir empresas para amigos da construção, cumprir as obrigações
                anuais e resolver a burocracia que ninguém explica direito em português.
              </p>
              <div className="soft-card flex items-start gap-4 p-5">
                <Quote className="mt-0.5 size-6 shrink-0 text-primary" />
                <p className="text-sm font-medium leading-relaxed text-foreground">
                  A DestravaUSA existe para fazer por outros brasileiros o que fizeram por mim: abrir
                  caminho, com preço justo e sem enrolação.
                </p>
              </div>
              <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
                <MapPin className="size-4 text-primary" />
                Massachusetts, EUA
              </div>
            </div>

            <div className="group/gallery grid grid-cols-2 gap-4">
              <div className="group/photo col-span-2 overflow-hidden rounded-3xl border border-border shadow-card transition-opacity duration-300 group-hover/gallery:opacity-60 hover:opacity-100!">
                <img
                  src={storyLadder}
                  alt="Eduardo trabalhando em obra de pintura nos EUA, no início da carreira"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-110"
                />
              </div>
              <div className="group/photo overflow-hidden rounded-3xl border border-border shadow-card transition-opacity duration-300 group-hover/gallery:opacity-60 hover:opacity-100!">
                <img
                  src={storyBucket}
                  alt="Eduardo em um trabalho de pintura residencial nos EUA"
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-110"
                />
              </div>
              <div className="group/photo overflow-hidden rounded-3xl border border-border shadow-card transition-opacity duration-300 group-hover/gallery:opacity-60 hover:opacity-100!">
                <img
                  src={storyTruck}
                  alt="Caminhonete da empresa de pintura de Eduardo nos EUA"
                  className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-110"
                />
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Quem já destravou</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Quem já abriu a empresa com a gente
            </h2>
            <p className="mt-4 text-muted-foreground">
              Depoimentos reais, gravados pelos próprios clientes.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videoTestimonials.map((v) => (
              <figure
                key={v.name}
                className="surface-card group overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
              >
                <div className="relative aspect-[9/16] bg-ink">
                  <video
                    src={v.src}
                    poster={v.poster}
                    controls
                    preload="metadata"
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-sm font-semibold">{v.name}</p>
                  <p className="text-xs text-muted-foreground">{v.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.quote}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Steps */}
      <section id="como-funciona" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Como funciona</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Da assinatura ao EIN em dias, não em meses
            </h2>
            <p className="mt-4 text-muted-foreground">
              Você envia os documentos uma vez. Nós cuidamos do resto e você acompanha cada etapa
              no Portal do Cliente.
            </p>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li
                key={s.n}
                className="soft-card group p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                <span className="grid size-9 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                  {s.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Included */}
      <section id="servicos" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Tudo incluído</span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Você não compra um registro. Compra a empresa funcionando.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {includes.map((i) => (
                <article
                  key={i.t}
                  className="surface-card group p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-glow"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-accent text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <i.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{i.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Banking */}
      <section>
        <Reveal className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">Conta bancária</span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Conta empresarial em dólar, sem sair de casa</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Trabalhamos com bancos e fintechs que aceitam sócios não residentes. Preparamos a
            documentação, revisamos a aplicação e acompanhamos até a resposta do banco.
          </p>
          <ul className="mt-7 space-y-3 text-sm">
            {[
              "Sem SSN ou ITIN: passaporte e LLC aprovada bastam",
              "Aplicação remota na maioria dos casos",
              "Documentação preparada e revisada por nós",
              "Cartão corporativo e transferências internacionais",
              "Parceiro de câmbio para trazer o dinheiro ao Brasil ou a Portugal",
            ].map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent">
                  <Check className="size-3 text-primary" />
                </span>
                <span className="text-muted-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {banks.map((b) => (
            <div
              key={b}
              className="soft-card group grid place-items-center gap-2 px-4 py-7 text-center text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-accent"
            >
              <CreditCard className="size-5 text-primary transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
              {b}
            </div>
          ))}
        </div>
        </Reveal>
      </section>

      {/* States */}
      <section id="estados" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">Onde registrar</span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                O estado certo depende do seu negócio. Nós indicamos.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {states.map((s) => (
                <article
                  key={s.name}
                  className="surface-card group flex flex-col gap-3 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-glow"
                >
                  <h3 className="font-display text-xl font-bold">{s.name}</h3>
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    {s.tag}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </article>
              ))}
            </div>
            <OtherStatePicker />
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Mais avaliações</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Brasileiros e latinos faturando em dólar</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => {
              const initials = t.n
                .split(" ")
                .filter((w) => /^[A-Za-zÀ-ÿ]/.test(w))
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase();
              return (
                <figure
                  key={t.n}
                  className="soft-card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
                >
                  <figcaption className="flex items-center gap-3 border-b border-border/60 bg-card px-4 py-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground">
                      {initials}
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold">{t.n}</span>
                      <span className="block text-xs text-muted-foreground">{t.r}</span>
                    </span>
                  </figcaption>
                  <div className="flex-1 bg-[#e9edef] p-4">
                    <blockquote className="ml-auto max-w-[92%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2 text-sm leading-relaxed text-[#111b21] shadow-sm">
                      {t.q}
                      <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#667781]">
                        <CheckCheck className="size-3.5 text-[#53bdeb]" />
                      </span>
                    </blockquote>
                  </div>
                </figure>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Pricing */}
      <section id="planos" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Investimento</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Valor fechado, apresentado depois do diagnóstico
            </h2>
            <p className="mt-4 text-muted-foreground">
              Cada negócio pede um estado e uma estrutura. Primeiro entendemos o seu caso pelo
              WhatsApp. Depois apresentamos um valor único, em contrato, sem custo escondido.
            </p>
          </div>

          <div className="surface-card mt-12 grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.85fr_1fr]">
            <div className="lg:border-r lg:border-border lg:pr-10">
              <span className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                Tudo incluído
              </span>
              <p className="mt-6 font-display text-5xl font-extrabold leading-none text-primary">Valor único</p>
              <p className="mt-2 text-sm text-muted-foreground">
                fechado em contrato, com a taxa oficial do estado informada antes do pagamento
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-accent p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <p className="text-sm font-semibold">
                  Registered agent por 12 meses incluso
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    Exigido por lei em todos os estados.
                  </span>
                </p>
              </div>
              <a href={WHATSAPP} className="btn-primary mt-8 w-full">
                Solicitar diagnóstico <ArrowRight className="size-4" />
              </a>
            </div>
            <ul className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {offerFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent">
                    <Check className="size-3 text-primary" />
                  </span>
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* State fit */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
            <div className="grid gap-6 border-b border-border bg-surface px-6 py-4 sm:grid-cols-[1fr_auto_8rem]">
              <span className="text-sm font-semibold">Estado</span>
              <span className="hidden text-right text-sm font-semibold sm:block">Indicado para</span>
              <span className="hidden text-right text-sm font-semibold sm:block">Manutenção anual</span>
            </div>
            {stateFit.map((s) => (
              <div
                key={s.name}
                className="grid items-center gap-2 border-b border-border px-6 py-4 transition-colors duration-200 last:border-b-0 hover:bg-surface sm:grid-cols-[1fr_auto_8rem] sm:gap-6"
              >
                <span className="font-medium">{s.name}</span>
                <div className="flex justify-between gap-6 sm:block sm:text-right">
                  <span className="text-sm text-muted-foreground sm:hidden">Indicado para:</span>
                  <span className="text-sm">{s.fit}</span>
                </div>
                <div className="flex justify-between gap-6 sm:block sm:text-right">
                  <span className="text-sm text-muted-foreground sm:hidden">Manutenção:</span>
                  <span className="text-sm font-semibold text-primary">{s.upkeep}</span>
                </div>
              </div>
            ))}
            <p className="bg-surface px-6 py-4 text-xs text-muted-foreground">
              As taxas oficiais de cada estado são informadas no diagnóstico e pagas diretamente ao estado.
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <span className="eyebrow">Dúvidas frequentes</span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Antes de começar</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-4xl bg-ink p-10 text-ink-foreground sm:p-14">
            <h2 className="max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
              Sua empresa americana pode estar aberta na próxima semana
            </h2>
            <p className="max-w-xl text-ink-foreground/75">
              Fale com um consultor. Entendemos seu negócio e indicamos a estrutura certa antes de qualquer pagamento.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP} className="btn-primary">
                Falar com um consultor <ArrowRight className="size-4" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 px-7 py-[0.9rem] text-sm font-semibold transition-colors duration-300 hover:border-ink-foreground/60 hover:bg-ink-foreground/10"
              >
                Ver o que está incluído
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display font-bold text-foreground">
            Destrava<span className="text-primary">USA</span>
          </p>
          <div className="flex flex-col gap-1 sm:items-end">
            <p>© {new Date().getFullYear()} DestravaUSA · Assessoria privada para empresas nos EUA</p>
            <p>15 Cleveland Avenue, Everett, MA</p>
            <p>
              Contato:{" "}
              <a href="mailto:destravausa@gmail.com" className="font-medium text-foreground underline-offset-4 hover:underline">
                destravausa@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-6xl border-t border-border px-5 pt-6">
          <div
            role="note"
            className="rounded-xl border-2 border-primary/40 bg-primary/10 px-5 py-4 text-sm font-semibold leading-relaxed text-foreground sm:text-base"
          >
            <p>
              A Destrava USA é uma assessoria privada de suporte administrativo B2B. Não possuímos
              afiliação com órgãos governamentais dos EUA e não prestamos aconselhamento jurídico.
            </p>
            <p className="mt-2">
              Não somos um órgão governamental e não emitimos documentos oficiais. As taxas estaduais
              não estão inclusas no valor da assessoria.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 py-6">
          <p className="max-w-4xl text-xs leading-relaxed text-muted-foreground">
            A DestravaUSA é uma empresa de assessoria administrativa e não é um escritório de advocacia
            nem de contabilidade (CPA). Não fornecemos aconselhamento jurídico, tributário ou
            financeiro. A aprovação de contas bancárias e de meios de pagamento está sujeita à análise
            exclusiva das respectivas instituições financeiras.
          </p>
        </div>
      </footer>
    </div>
  );
}
