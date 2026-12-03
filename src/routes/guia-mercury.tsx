import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  Globe2,
  Landmark,
  MapPin,
  Send,
  UserRound,
  XCircle,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/guia-mercury")({
  component: GuiaMercury,
  head: () => ({
    meta: [
      { title: "Guia Mercury: como preencher a aplicação da sua LLC sem erro | DestravaUSA" },
      {
        name: "description",
        content:
          "Passo a passo, campo por campo, para abrir a conta da sua LLC na Mercury morando no Brasil, sem os erros que mais causam recusa.",
      },
      { property: "og:title", content: "Guia Mercury: como preencher sem erro | DestravaUSA" },
      {
        property: "og:description",
        content: "O passo a passo da Destrava USA para a aplicação da Mercury, campo por campo.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/guia-mercury" },
    ],
    links: [{ rel: "canonical", href: "/guia-mercury" }],
  }),
});

const WHATSAPP =
  "https://wa.me/18572924040?text=Ol%C3%A1%2C%20quero%20ajuda%20para%20preencher%20a%20aplica%C3%A7%C3%A3o%20da%20Mercury";

type Field = {
  label: string;
  what: ReactNode;
  example?: string;
  watch?: ReactNode;
  danger?: boolean;
};

type Step = {
  id: string;
  short: string;
  title: string;
  intro: ReactNode;
  icon: typeof Building2;
  fields?: Field[];
  extra?: ReactNode;
};

const CHECKLIST = [
  { t: "Passaporte válido", d: "Não pode estar vencido. RG e CNH brasileira não são aceitos." },
  { t: "Articles of Organization", d: "O PDF do estado, com o carimbo FILED. Está no Portal, em Documentos > Societário." },
  { t: "Carta do EIN (CP 575 ou 147C)", d: "Está no Portal, em Documentos > Fiscal (IRS)." },
  { t: "Operating Agreement e Member Register assinados e datados", d: "Mostram que você é o dono da LLC. Nunca envie sem assinatura." },
  { t: "Comprovante de residência dos últimos 90 dias", d: "Conta de luz, água, internet ou extrato bancário no seu nome, com o endereço completo." },
  { t: "Extrato da sua conta pessoal", d: "Pode ser de banco brasileiro. Mostra de onde vem o primeiro depósito." },
  { t: "Site da empresa no ar", d: "Mesmo simples, de preferência em inglês. Página em construção pesa contra." },
  { t: "Descrição do negócio em inglês", d: "De 50 a 100 palavras: o que vende, para quem e de onde. A gente te ajuda a escrever." },
  { t: "VPN desligada", d: "Aplique da sua internet normal." },
];

const DESCRIPTION_EXAMPLE =
  "EXAMPLE LLC is a Wyoming e-commerce company that sells home and kitchen products online through its Shopify store (www.example.com). We source products from U.S. and international suppliers and sell to consumers in the United States. The business is managed remotely by its sole member, who lives in Brazil. The Mercury account will be used to receive Shopify payouts and to pay suppliers, apps and advertising.";

const STEPS: Step[] = [
  {
    id: "empresa",
    short: "Empresa",
    title: "Informações da empresa",
    icon: Building2,
    intro: (
      <>
        Na Mercury esta etapa aparece como <b>Company information</b>. Copie os dados exatamente
        como estão nos seus documentos.
      </>
    ),
    fields: [
      {
        label: "Legal business name",
        what: "O nome exato da LLC, igual aos Articles of Organization, incluindo \"LLC\".",
        example: "EXAMPLE LLC",
        watch: "Sem abreviar e sem trocar nenhuma letra.",
      },
      {
        label: "DBA",
        what: "Deixe em branco.",
        watch: "Só preencha se a empresa tiver nome fantasia registrado.",
      },
      {
        label: "Country of incorporation",
        what: (
          <>
            <b>United States</b>. Sua LLC foi formada nos Estados Unidos, no estado que aparece nos
            Articles.
          </>
        ),
        example: "United States",
        watch: (
          <>
            NUNCA marque <b>Brazil</b>, mesmo morando no Brasil. É o erro que mais reprova. A Mercury
            só atende empresas formadas nos EUA e recusa na hora.
          </>
        ),
        danger: true,
      },
      {
        label: "State of formation",
        what: "O estado que aparece nos seus Articles.",
        example: "Wyoming",
      },
      {
        label: "Company type",
        what: "LLC (Limited Liability Company).",
        example: "LLC",
        watch: "Não marque Corporation nem Sole proprietorship.",
      },
      {
        label: "EIN",
        what: "O número da carta do IRS, no formato 00-0000000.",
        example: "00-0000000",
        watch: "Confira dígito por dígito com a carta.",
      },
      {
        label: "Phone number",
        what: "Seu celular com o código do país.",
        example: "+55 31 99999-9999",
        watch: "Use um número que você atende de verdade. A Mercury pode ligar ou mandar código.",
      },
      {
        label: "Website",
        what: "O endereço do site da empresa.",
        example: "www.example.com",
        watch: "Site fora do ar ou \"em construção\" pesa contra a aprovação.",
      },
      {
        label: "Industry",
        what: "A categoria mais próxima do que a empresa faz de verdade.",
        example: "E-commerce / Retail",
        watch: "Escolha o que é verdade. Tentar \"maquiar\" a atividade costuma piorar.",
      },
      {
        label: "Business description",
        what: "Em inglês: o que você vende, para quem e de onde a empresa é administrada.",
        example: DESCRIPTION_EXAMPLE,
        watch:
          "Adapte para o seu negócio real. Só escreva que vende para clientes nos EUA se isso for verdade: a Mercury pode pedir prova depois.",
      },
    ],
  },
  {
    id: "enderecos",
    short: "Endereços",
    title: "Endereços da empresa",
    icon: MapPin,
    intro: (
      <>
        A Mercury pede <b>dois endereços diferentes</b> para a empresa, e cada um tem uma regra. É
        aqui que muita gente erra.
      </>
    ),
    fields: [
      {
        label: "Legal address",
        what: (
          <>
            O endereço da empresa nos EUA que está nos seus <b>Articles of Organization</b>, igual.
            Ele aparece no Portal, na aba Início.
          </>
        ),
        example: "30 N Gould St Ste 0000, Sheridan, WY 82801",
        watch: "Copie exatamente como está nos Articles, inclusive o número da suíte (Ste ou #).",
      },
      {
        label: "Physical address",
        what: (
          <>
            O endereço de onde você <b>realmente administra a empresa</b>. Se você mora no Brasil:
            o endereço da sua casa no Brasil.
          </>
        ),
        example: "Rua Exemplo, 123, Bairro, Cidade - UF, 00000-000, Brazil",
        watch: (
          <>
            Aqui NÃO pode endereço de Registered Agent, caixa postal, endereço virtual (com #número
            de caixa), UPS Store nem escritório virtual. Use o endereço real, que você consegue
            comprovar.
          </>
        ),
        danger: true,
      },
    ],
    extra: (
      <Note tone="ok" title="Pode ficar tranquilo">
        A Mercury aceita endereço residencial e endereço fora dos EUA como endereço físico. Você não
        precisa ter escritório nos EUA para isso. O que ela não aceita é um endereço de fachada no
        lugar do endereço real.
      </Note>
    ),
  },
  {
    id: "socio",
    short: "Sócio",
    title: "Dados do sócio",
    icon: UserRound,
    intro: (
      <>
        Na Mercury esta etapa aparece como <b>Ownership</b> ou <b>Beneficial owners</b>. Todo sócio
        com 25% ou mais precisa ser cadastrado.
      </>
    ),
    fields: [
      {
        label: "Full legal name",
        what: "Seu nome completo, exatamente como está no passaporte.",
        watch: "Tem que ser igual ao nome da carta do EIN e do Operating Agreement. Não pule sobrenome.",
      },
      {
        label: "Ownership percentage",
        what: "Sua participação na empresa.",
        example: "100%",
      },
      {
        label: "Title",
        what: "Seu cargo na empresa.",
        example: "Owner / Sole Member",
      },
      {
        label: "Residential address",
        what: "Onde você mora hoje, igual ao comprovante de residência.",
        watch: "Sem caixa postal. Tem que bater com o documento que você vai enviar.",
      },
      {
        label: "ID document",
        what: (
          <>
            Foto da página do <b>passaporte</b> com a sua foto, e depois a selfie.
          </>
        ),
        watch:
          "Foto original, nítida, sem reflexo e sem cortar as bordas. Nada de xerox. RG e CNH brasileira não são aceitos.",
        danger: true,
      },
    ],
    extra: (
      <Note tone="tip" title="O dono da LLC é outra empresa (holding)?">
        A Mercury não aceita uma empresa como dona final. Cadastre a pessoa física que está por trás
        da holding.
      </Note>
    ),
  },
  {
    id: "documentos",
    short: "Documentos",
    title: "Documentos da empresa",
    icon: FileText,
    intro: (
      <>
        Envie os PDFs completos, que estão no Portal, em <b>Documentos</b>. Nada de print de tela ou
        página cortada.
      </>
    ),
    fields: [
      {
        label: "Formation document",
        what: "Articles of Organization, o PDF com o carimbo FILED do estado.",
      },
      {
        label: "EIN document",
        what: "A carta do IRS: CP 575 ou 147C.",
      },
      {
        label: "Ownership documents",
        what: "Operating Agreement e Member Register, assinados e datados.",
        watch: "Nunca envie documento sem assinatura ou com a data em branco.",
      },
      {
        label: "Proof of address",
        what: "Se pedirem: conta de consumo ou extrato bancário dos últimos 90 dias, no seu nome.",
      },
    ],
  },
  {
    id: "atividade",
    short: "Atividade",
    title: "Atividade da conta",
    icon: Landmark,
    intro: (
      <>
        Aqui a Mercury quer entender como a conta vai ser usada. Responda com números realistas e{" "}
        <b>sempre com a verdade</b>.
      </>
    ),
    fields: [
      {
        label: "Do you currently have U.S. operations?",
        what: (
          <>
            <b>Yes</b>: se você já vende, presta serviço ou compra de fornecedores nos EUA.
            <br />
            <b>No, but I plan in the next 6 months</b>: se você tem um plano real de atender o
            mercado americano.
          </>
        ),
        watch: (
          <>
            Responder <b>"No, I don't plan to"</b> faz a Mercury recusar ou restringir a conta. Mas
            não invente: ela pode pedir prova depois (vendas para clientes americanos, contratos,
            fornecedores), e sem prova a conta pode ser bloqueada.
          </>
        ),
        danger: true,
      },
      {
        label: "Expected activity",
        what: "O que vai entrar e sair da conta: recebimentos (Shopify, Stripe, clientes) e pagamentos (fornecedores, apps, anúncios).",
        watch: "Valores exagerados chamam atenção. Seja realista.",
      },
      {
        label: "Where will your first deposits come from?",
        what: "Self, se o dinheiro vem da sua conta pessoal.",
        example: "Self",
        watch: "Tenha o extrato pessoal pronto para mostrar a origem.",
      },
      {
        label: "Countries of activity",
        what: "Os países onde você realmente vende ou compra.",
        watch:
          "Negócio com país da lista proibida da Mercury também é motivo de recusa. Na dúvida, fale com a gente.",
      },
    ],
  },
];

const ERRORS = [
  "Marcar Brazil como país de formação da empresa.",
  "Abrir a conta Personal (pessoa física) em vez de Business. A sua é sempre Business.",
  "Usar o endereço do Registered Agent ou da caixa virtual como endereço físico.",
  "Mandar RG ou CNH em vez de passaporte, ou passaporte vencido.",
  "Responder que não tem nem pretende ter operações nos EUA.",
  "Nome diferente entre passaporte, EIN e documentos (por exemplo, faltando um sobrenome).",
  "Descrição vaga do negócio e site fora do ar.",
  "Aplicar com VPN ligada.",
  "Deixar uma IA (ChatGPT, Claude etc.) preencher sozinha, sem conferir campo por campo.",
];

const TAB_ORDER = ["antes", ...STEPS.map((s) => s.id), "erros", "depois"];

function GuiaMercury() {
  const [tab, setTab] = useState("antes");
  const idx = TAB_ORDER.indexOf(tab);
  useEffect(() => {
    document
      .querySelector('#guia [role="tab"][data-state="active"]')
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [tab]);
  const go = (to: string) => {
    setTab(to);
    if (typeof window !== "undefined") {
      document.getElementById("guia")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-5">
          <a href="/" className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight sm:text-lg">
            <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Globe2 className="size-4" />
            </span>
            Destrava<span className="text-primary">USA</span>
          </a>
          <div className="flex items-center gap-2">
            <a href="/entrar" className="btn-ghost whitespace-nowrap !px-3 !py-2.5 !text-sm sm:!px-4">
              <span className="sm:hidden">Entrar</span>
              <span className="hidden sm:inline">Área do cliente</span>
            </a>
            <a href={WHATSAPP} className="btn-primary whitespace-nowrap !px-3 !py-2.5 !text-sm sm:!px-5">
              <span className="sm:hidden">Ajuda</span>
              <span className="hidden sm:inline">Preencher com a gente</span>
            </a>
          </div>
        </div>
      </header>

      <section className="hero-glow">
        <div className="mx-auto max-w-4xl px-4 pb-10 pt-14 text-center sm:px-5 sm:pt-20">
          <span className="eyebrow">Guia Destrava USA</span>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Conta da sua LLC na <span className="text-gradient-accent">Mercury</span>, sem erro
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            O passo a passo campo por campo. A maioria das recusas não acontece por causa da empresa,
            e sim por um campo preenchido errado.
          </p>
          <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-destructive/30 bg-destructive/5 p-5 text-left">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div className="text-sm sm:text-base">
                <p className="font-bold text-destructive">O erro nº 1 que reprova brasileiros</p>
                <p className="mt-1 text-foreground/90">
                  Marcar <b>Brazil</b> no país onde a empresa foi formada. Sua LLC foi formada nos{" "}
                  <b>Estados Unidos</b>. Se você marcar Brasil, a Mercury recusa automaticamente com a
                  mensagem <i>"we don't provide services to customers in your country"</i>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main id="guia" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-20 sm:px-5">
        <Tabs value={tab} onValueChange={go}>
          <div className="sticky top-[73px] z-40 -mx-4 bg-background/90 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:px-0">
            <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-2xl p-1.5 [scrollbar-width:none]">
              <Tab value="antes" n="✓" label="Antes de começar" />
              {STEPS.map((s, i) => (
                <Tab key={s.id} value={s.id} n={String(i + 1)} label={s.short} />
              ))}
              <Tab value="erros" n="!" label="Erros que reprovam" />
              <Tab value="depois" n="→" label="Depois de enviar" />
            </TabsList>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${((idx + 1) / TAB_ORDER.length) * 100}%` }}
              />
            </div>
          </div>

          <TabsContent value="antes" className="mt-6">
            <Checklist />
            <Pager idx={idx} go={go} />
          </TabsContent>

          {STEPS.map((s, i) => (
            <TabsContent key={s.id} value={s.id} className="mt-6">
              <StepHeader icon={s.icon} n={i + 1} title={s.title} intro={s.intro} />
              <div className="mt-6 grid gap-4">
                {s.fields?.map((f) => (
                  <FieldCard key={f.label} f={f} />
                ))}
              </div>
              {s.extra && <div className="mt-4">{s.extra}</div>}
              <Pager idx={idx} go={go} />
            </TabsContent>
          ))}

          <TabsContent value="erros" className="mt-6">
            <StepHeader
              icon={XCircle}
              n="!"
              title="Erros que reprovam"
              intro="Antes de clicar em enviar, confira um por um. Se algum destes aconteceu, volte e corrija."
              danger
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {ERRORS.map((e) => (
                <li key={e} className="surface-card flex gap-3 p-4 text-sm">
                  <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
            <Pager idx={idx} go={go} />
          </TabsContent>

          <TabsContent value="depois" className="mt-6">
            <StepHeader
              icon={Send}
              n="→"
              title="Depois de enviar"
              intro="A resposta costuma chegar por e-mail em poucos dias úteis."
            />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <InfoCard title="Pediram mais documentos?">
                Fale com a gente antes de responder. Depois responda em até 24 horas, de forma curta e
                objetiva, mandando exatamente o que pediram.
              </InfoCard>
              <InfoCard title="Foi aprovado?">
                Use a conta só para a atividade que você descreveu. Evite depósitos grandes sem
                explicação e transferências para países de risco.
              </InfoCard>
              <InfoCard title="Foi negado?">
                Não aplique de novo no impulso. Mande o e-mail da recusa para a gente: descobrimos o
                motivo, corrigimos e, se for o caso, partimos para uma nova aplicação ou outro banco.
              </InfoCard>
            </div>
            <Note tone="tip" title="Importante" className="mt-4">
              A aprovação é decisão exclusiva da Mercury, e ninguém consegue garantir. O que a Destrava
              USA faz é deixar a sua empresa e a sua aplicação o mais corretas possível e, se precisar,
              indicar outras opções de banco para a sua LLC.
            </Note>
            <Pager idx={idx} go={go} />
          </TabsContent>
        </Tabs>

        <div className="mt-16 overflow-hidden rounded-3xl bg-ink p-8 text-center text-ink-foreground sm:p-12">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Vai preencher agora?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-foreground/80">
            Faça numa chamada com a gente, compartilhando a tela. Leva uns 20 minutos e evita qualquer
            erro.
          </p>
          <a href={WHATSAPP} className="btn-primary mt-6">
            Chamar a Destrava USA no WhatsApp <ArrowRight className="size-4" />
          </a>
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Guia atualizado em dezembro de 2026 com base nas regras publicadas pela Mercury. As regras dos
          bancos mudam sem aviso: confirme com a Destrava USA no dia da sua aplicação. Os nomes dos
          campos podem variar um pouco na tela da Mercury. A Mercury é uma empresa de tecnologia
          financeira, não um banco, e a Destrava USA não tem vínculo com ela.
        </p>
      </main>
    </div>
  );
}

function Tab({ value, n, label }: { value: string; n: string; label: string }) {
  return (
    <TabsTrigger
      value={value}
      className="group shrink-0 gap-2 rounded-xl px-3 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
    >
      <span className="grid size-5 place-items-center rounded-full bg-background/70 text-[11px] font-bold text-primary group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground">
        {n}
      </span>
      {label}
    </TabsTrigger>
  );
}

function StepHeader({
  icon: Icon,
  n,
  title,
  intro,
  danger,
}: {
  icon: typeof Building2;
  n: number | string;
  title: string;
  intro: ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        className={cn(
          "grid size-12 shrink-0 place-items-center rounded-2xl",
          danger ? "bg-destructive/10 text-destructive" : "bg-accent text-primary",
        )}
      >
        <Icon className="size-6" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {typeof n === "number" ? `Passo ${n}` : n === "!" ? "Atenção" : n === "✓" ? "Checklist" : "Próximos passos"}
        </p>
        <h2 className="font-display text-2xl font-extrabold">{title}</h2>
        <p className="mt-1 text-muted-foreground">{intro}</p>
      </div>
    </div>
  );
}

function FieldCard({ f }: { f: Field }) {
  return (
    <div className={cn("surface-card p-5 sm:p-6", f.danger && "ring-2 ring-destructive/25")}>
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded-lg bg-surface px-2.5 py-1 font-mono text-sm font-semibold text-primary">
          {f.label}
        </code>
        {f.danger && (
          <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-bold text-destructive">
            Campo que mais reprova
          </span>
        )}
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">O que colocar</p>
          <p className="mt-1 text-[15px]">{f.what}</p>
          {f.example && <CopyBox text={f.example} />}
        </div>
        {f.watch && (
          <div
            className={cn(
              "rounded-2xl p-4 text-sm",
              f.danger ? "bg-destructive/5 text-foreground" : "bg-surface text-foreground/90",
            )}
          >
            <p
              className={cn(
                "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider",
                f.danger ? "text-destructive" : "text-muted-foreground",
              )}
            >
              <AlertTriangle className="size-3.5" /> Cuidado
            </p>
            <p className="mt-1">{f.watch}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CopyBox({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-surface p-3">
      <p className="flex-1 font-mono text-[13px] leading-relaxed text-foreground/90">{text}</p>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
        className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-accent"
        aria-label="Copiar exemplo"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        {copied ? "Copiado" : "Copiar"}
      </button>
    </div>
  );
}

function Checklist() {
  const [done, setDone] = useState<Record<number, boolean>>({});
  const count = Object.values(done).filter(Boolean).length;
  const all = count === CHECKLIST.length;
  return (
    <>
      <StepHeader
        icon={ClipboardCheck}
        n="✓"
        title="Antes de começar"
        intro="Separe tudo isso antes de abrir o formulário. Marque cada item quando estiver na sua mão."
      />
      <div className="mt-6 surface-card divide-y divide-border">
        {CHECKLIST.map((c, i) => (
          <button
            key={c.t}
            type="button"
            onClick={() => setDone((d) => ({ ...d, [i]: !d[i] }))}
            className="flex w-full items-start gap-4 p-4 text-left transition-colors hover:bg-surface sm:p-5"
          >
            <span
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 transition-colors",
                done[i] ? "border-primary bg-primary text-primary-foreground" : "border-border",
              )}
            >
              {done[i] && <Check className="size-4" />}
            </span>
            <span>
              <span className={cn("font-semibold", done[i] && "text-muted-foreground line-through")}>
                {c.t}
              </span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{c.d}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        className={cn(
          "mt-4 flex items-center gap-3 rounded-2xl p-4 text-sm font-semibold",
          all ? "bg-emerald-50 text-emerald-700" : "bg-surface text-muted-foreground",
        )}
      >
        <CheckCircle2 className="size-5" />
        {all
          ? "Tudo pronto. Pode começar a aplicação."
          : `${count} de ${CHECKLIST.length} itens prontos. Não comece antes de ter todos.`}
      </div>
    </>
  );
}

function Pager({ idx, go }: { idx: number; go: (t: string) => void }) {
  const prev = TAB_ORDER[idx - 1];
  const next = TAB_ORDER[idx + 1];
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      {prev ? (
        <button type="button" onClick={() => go(prev)} className="btn-ghost !px-4 !py-2.5 !text-sm">
          <ArrowLeft className="size-4" /> Voltar
        </button>
      ) : (
        <span />
      )}
      {next && (
        <button type="button" onClick={() => go(next)} className="btn-primary !px-5 !py-2.5 !text-sm">
          Próximo passo <ArrowRight className="size-4" />
        </button>
      )}
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="surface-card p-5">
      <p className="font-display font-bold">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function Note({
  tone,
  title,
  children,
  className,
}: {
  tone: "ok" | "tip";
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl p-4 text-sm sm:p-5",
        tone === "ok" ? "bg-emerald-50 text-emerald-900" : "bg-accent text-accent-foreground",
        className,
      )}
    >
      {tone === "ok" ? (
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
      ) : (
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-primary" />
      )}
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-1">{children}</p>
      </div>
    </div>
  );
}
