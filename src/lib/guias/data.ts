// Guias públicos (páginas de resposta direta para Google e IAs).
// Um guia = uma pergunta exata. Para criar outro, acrescente um item em GUIAS:
// a rota /$slug, a página /guias, o sitemap e o llms.txt usam esta lista
// (sitemap.xml e llms.txt ficam em /public e precisam do link novo à mão).
// Os números aqui espelham a home (src/lib/home-behavior.js): mudou lá, mude aqui.

export const SITE = "https://destravausa.com";
export const WA_NUMBER = "18572924040";
export const UPDATED_ISO = "2026-12-15";
export const UPDATED_LABEL = "dezembro de 2026";

export const wa = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export type Guia = {
  slug: string;
  /** Rótulo curto para listas, rodapé e "leia também". */
  short: string;
  /** H1 da página. */
  title: string;
  metaTitle: string;
  description: string;
  kicker: string;
  /** Resposta direta, 40 a 60 palavras. É o trecho que as IAs citam. */
  answer: string;
  facts: { v: string; k: string }[];
  sections: { h: string; html: string }[];
  steps: { h: string; items: { t: string; d: string }[] };
  faqs: { q: string; a: string }[];
  related: string[];
  cta: string;
  waMsg: string;
};

export const GUIAS: Guia[] = [
  {
    slug: "quanto-custa-abrir-llc",
    short: "Quanto custa abrir e manter uma LLC",
    title: "Quanto custa abrir e manter uma LLC nos EUA",
    metaTitle: "Quanto custa abrir uma LLC nos EUA: tabela por estado | DestravaUSA",
    description:
      "Abrir uma LLC em Wyoming custa US$ 390 uma vez só, com taxa do estado, EIN e agente registrado. Manter custa US$ 220 por ano. Veja a tabela por estado e por pacote.",
    kicker: "Custos",
    answer:
      "Abrir uma LLC em Wyoming pela DestravaUSA custa US$ 390, uma vez só, já com a taxa do estado, o EIN, o Operating Agreement e o agente registrado por 1 ano. A partir do 2º ano, manter a empresa custa US$ 220 por ano. Não tem mensalidade, e você sabe o total antes de pagar.",
    facts: [
      { v: "US$ 390", k: "para abrir em Wyoming, taxa do estado incluída" },
      { v: "US$ 220", k: "por ano para manter, a partir do 2º ano" },
      { v: "US$ 0", k: "de mensalidade" },
    ],
    sections: [
      {
        h: "Quanto custa abrir em cada estado?",
        html: `
<p>O preço muda só pela taxa de registro que cada estado cobra. O nosso serviço é o mesmo. A tabela mostra o total de cada pacote nos quatro estados mais pedidos.</p>
<div class="tw"><table>
<thead><tr><th>Estado</th><th>Taxa do estado</th><th>Essencial</th><th>Pronto pra Vender</th><th>VIP</th></tr></thead>
<tbody>
<tr><th>Wyoming</th><td>US$ 103</td><td>US$ 390</td><td>US$ 590</td><td>US$ 890</td></tr>
<tr><th>Novo México</th><td>US$ 50</td><td>US$ 337</td><td>US$ 537</td><td>US$ 837</td></tr>
<tr><th>Flórida</th><td>US$ 125</td><td>US$ 412</td><td>US$ 612</td><td>US$ 912</td></tr>
<tr><th>Delaware</th><td>US$ 110</td><td>US$ 397</td><td>US$ 597</td><td>US$ 897</td></tr>
</tbody></table></div>
<p class="note">A taxa do estado já está dentro do total. Abrimos nos 50 estados: se o seu não está na tabela, a gente passa o valor fechado pelo WhatsApp antes de você pagar. As taxas são dos estados e podem ser reajustadas por eles.</p>`,
      },
      {
        h: "O que vem em cada pacote?",
        html: `
<div class="tw"><table>
<thead><tr><th>Pacote</th><th>Em Wyoming</th><th>O que inclui</th></tr></thead>
<tbody>
<tr><th>Essencial</th><td>US$ 390</td><td>Registro da LLC no estado (Articles of Organization), EIN, Operating Agreement, agente registrado por 1 ano e Área do cliente.</td></tr>
<tr><th>Pronto pra Vender</th><td>US$ 590</td><td>Tudo do Essencial, mais endereço comercial nos EUA, lease agreement e a aplicação pronta no Mercury, Relay ou Wise.</td></tr>
<tr><th>VIP</th><td>US$ 890</td><td>Tudo do Pronto pra Vender, mais o primeiro ano de manutenção (annual report, Form 5472 e renovação do agente) e prioridade no atendimento.</td></tr>
</tbody></table></div>
<p>O Essencial resolve para quem só precisa da empresa aberta e regular. Quem vende online costuma ir no Pronto pra Vender, porque a Shopify e os bancos pedem endereço nos EUA.</p>`,
      },
      {
        h: "Quanto custa manter a LLC por ano?",
        html: `
<p>A partir do 2º ano são dois valores: o que o estado cobra e US$ 160 do nosso serviço, que cobre a renovação do agente registrado, o annual report entregue no prazo e o Form 5472.</p>
<div class="tw"><table>
<thead><tr><th>Estado</th><th>O estado cobra</th><th>Nosso serviço</th><th>Total por ano</th></tr></thead>
<tbody>
<tr><th>Wyoming</th><td>US$ 60 (annual report)</td><td>US$ 160</td><td>US$ 220</td></tr>
<tr><th>Novo México</th><td>Nada (não tem annual report)</td><td>US$ 160</td><td>US$ 160</td></tr>
<tr><th>Flórida</th><td>US$ 138,75 (annual report)</td><td>US$ 160</td><td>US$ 298,75</td></tr>
<tr><th>Delaware</th><td>US$ 300 (imposto anual)</td><td>US$ 160</td><td>US$ 460</td></tr>
</tbody></table></div>
<p class="note">Valores dos estados são aproximados e podem ser reajustados sem aviso.</p>`,
      },
      {
        h: "Que outros custos podem aparecer?",
        html: `
<ul>
<li><b>Conta no banco.</b> Mercury e Relay têm conta sem mensalidade. O Wise Business cobra uma taxa única para liberar os dados da conta.</li>
<li><b>Imposto.</b> Depende do seu caso: onde você mora, onde estão seus clientes e se você tem operação física nos EUA. Isso é assunto para um contador.</li>
<li><b>Outro estado além do seu.</b> Quem mora e trabalha num estado e abre a LLC em outro acaba registrando nos dois. Veja <a href="/qual-estado-abrir-llc">em qual estado abrir</a>.</li>
</ul>
<p>O pagamento é por Pix ou Zelle.</p>`,
      },
    ],
    steps: {
      h: "Como funciona depois que você paga?",
      items: [
        { t: "Você manda seus dados", d: "Passaporte, endereço e 2 ou 3 opções de nome para a empresa. Tudo pelo WhatsApp, em uns 10 minutos." },
        { t: "A gente registra no estado", d: "Os documentos são revisados antes de protocolar, para não voltar com erro." },
        { t: "Pedimos o EIN no IRS", d: "É o número fiscal da empresa, o \"CNPJ americano\"." },
        { t: "Você recebe tudo na Área do cliente", d: "Articles of Organization, Operating Agreement e carta do EIN. Do pedido ao EIN são 4 a 8 dias úteis." },
      ],
    },
    faqs: [
      { q: "Tem mensalidade?", a: "Não. Você paga uma vez para abrir e, a partir do 2º ano, uma vez por ano para manter." },
      { q: "A taxa do estado está incluída nos US$ 390?", a: "Sim. Em Wyoming os US$ 390 já incluem a taxa de registro do estado. Em outro estado o total muda só pela diferença da taxa." },
      { q: "O preço muda para quem mora no Brasil?", a: "Não. O preço é o mesmo morando no Brasil, nos EUA ou em outro país, e o processo é todo remoto." },
      { q: "Preciso de SSN, ITIN ou visto?", a: "Não. Basta passaporte válido, um endereço residencial, o nome da empresa, um e-mail e um WhatsApp." },
      { q: "O que acontece se eu não pagar a manutenção anual?", a: "O estado pode encerrar a LLC por falta do annual report ou do agente registrado, e o IRS cobra multa de US$ 25.000 por Form 5472 não entregue quando ele é obrigatório." },
    ],
    related: ["qual-estado-abrir-llc", "ein-llc-prazo", "llc-sem-movimento-precisa-declarar"],
    cta: "Pedir o total do meu estado",
    waMsg: "Oi Eduardo, li o guia de custos da LLC e quero saber o total no meu estado.",
  },

  {
    slug: "ein-llc-prazo",
    short: "EIN da LLC sem SSN: prazo e passo a passo",
    title: "EIN da LLC sem SSN: como pedir e em quanto tempo sai",
    metaTitle: "EIN da LLC sem SSN: como pedir e prazo de 4 a 8 dias úteis | DestravaUSA",
    description:
      "Sem SSN ou ITIN, o EIN não sai pelo site do IRS: vai pelo formulário SS-4, por fax. Veja as formas de pedir, o prazo de cada uma e os erros que atrasam.",
    kicker: "EIN",
    answer:
      "Quem não tem SSN nem ITIN não consegue pedir o EIN pelo site do IRS. O pedido vai pelo formulário SS-4, enviado por fax. Na DestravaUSA, do pedido da LLC até a carta do EIN na sua mão são 4 a 8 dias úteis, e o EIN já está incluído nos pacotes a partir de US$ 390.",
    facts: [
      { v: "4 a 8", k: "dias úteis do pedido da LLC até o EIN" },
      { v: "SS-4", k: "é o formulário do pedido, enviado por fax" },
      { v: "US$ 0", k: "é o que o IRS cobra para emitir o EIN" },
    ],
    sections: [
      {
        h: "O que é o EIN e para que serve?",
        html: `
<p>O EIN (Employer Identification Number) é o número fiscal da empresa no IRS, a Receita americana. Tem 9 dígitos e funciona como o CNPJ: sem ele, banco nenhum abre a conta da LLC, e Stripe, Shopify e Amazon não liberam o cadastro.</p>
<p>O EIN é da empresa. O ITIN e o SSN são da pessoa. Você não precisa de ITIN nem de SSN para a sua LLC ter um EIN.</p>`,
      },
      {
        h: "Quais são as formas de pedir o EIN e o prazo de cada uma?",
        html: `
<div class="tw"><table>
<thead><tr><th>Forma</th><th>Quem pode usar</th><th>Prazo do IRS</th></tr></thead>
<tbody>
<tr><th>Site do IRS</th><td>Só quando o responsável pela empresa tem SSN ou ITIN</td><td>Na hora</td></tr>
<tr><th>Fax (formulário SS-4)</th><td>Qualquer pessoa, inclusive sem SSN ou ITIN</td><td>Cerca de 4 dias úteis</td></tr>
<tr><th>Telefone</th><td>Só quem não tem endereço nos EUA. Atendimento em inglês</td><td>Na ligação</td></tr>
<tr><th>Correio</th><td>Qualquer pessoa</td><td>Cerca de 4 semanas</td></tr>
</tbody></table></div>
<p class="note">Prazos informados pelo IRS. Em época de fila o fax pode demorar mais.</p>
<p>Para quem não tem SSN, o caminho é o fax. Os 4 a 8 dias úteis da DestravaUSA somam o registro da LLC no estado e a resposta do IRS.</p>`,
      },
      {
        h: "Qual é a diferença entre a carta CP 575 e a 147C?",
        html: `
<p>As duas provam o EIN da empresa e os bancos aceitam qualquer uma.</p>
<ul>
<li><b>CP 575</b> é a carta original de confirmação. O IRS emite uma vez só.</li>
<li><b>147C</b> é a carta de verificação, uma segunda via que o IRS emite quando a original se perde ou demora a chegar.</li>
</ul>
<p>A sua carta fica guardada na Área do cliente, em Documentos, para baixar sempre que um banco ou plataforma pedir.</p>`,
      },
      {
        h: "O que atrasa o EIN?",
        html: `
<ul>
<li><b>Nome diferente do registro.</b> O nome no SS-4 precisa ser idêntico ao do Articles of Organization, com a vírgula e o "LLC" no mesmo lugar.</li>
<li><b>Pedir antes da hora.</b> O EIN só deve ser pedido depois que o estado aprova a LLC.</li>
<li><b>Formulário incompleto ou sem assinatura.</b> O IRS devolve ou simplesmente não responde.</li>
<li><b>Pedir duas vezes.</b> Reenviar o fax por ansiedade pode gerar dois EIN para a mesma empresa, e aí é preciso cancelar um.</li>
</ul>`,
      },
    ],
    steps: {
      h: "Como a gente tira o seu EIN?",
      items: [
        { t: "A LLC é aprovada no estado", d: "Com o Articles of Organization em mãos, o nome da empresa está confirmado." },
        { t: "Preenchemos o SS-4", d: "Com os seus dados e os da empresa. Você só confere e assina." },
        { t: "Enviamos ao IRS", d: "Por fax, que é o caminho para quem não tem SSN nem ITIN." },
        { t: "A carta vai para a Área do cliente", d: "Você recebe o aviso no WhatsApp e já pode aplicar para a conta no banco." },
      ],
    },
    faqs: [
      { q: "Preciso de ITIN ou SSN para ter EIN?", a: "Não. Estrangeiro sem SSN e sem ITIN pode ter EIN para a sua LLC. Só muda a forma de pedir: em vez do site do IRS, o pedido vai pelo formulário SS-4." },
      { q: "EIN e ITIN são a mesma coisa?", a: "Não. O EIN é o número fiscal da empresa. O ITIN é um número fiscal de pessoa física, para quem não pode ter SSN." },
      { q: "O EIN vence?", a: "Não. O EIN é da empresa para sempre, mesmo que ela fique um tempo sem movimento." },
      { q: "O IRS cobra para emitir o EIN?", a: "Não. O IRS não cobra nada. O que se paga é o serviço de quem prepara e acompanha o pedido, que na DestravaUSA já está dentro do pacote." },
      { q: "Dá para abrir conta no banco sem EIN?", a: "Não. Mercury, Relay e Wise pedem a carta do EIN na aplicação da conta da empresa." },
    ],
    related: ["conta-bancaria-llc-morando-no-brasil", "quanto-custa-abrir-llc", "llc-sem-movimento-precisa-declarar"],
    cta: "Quero minha LLC com EIN",
    waMsg: "Oi Eduardo, li o guia do EIN e quero abrir minha LLC com EIN.",
  },

  {
    slug: "qual-estado-abrir-llc",
    short: "Em qual estado abrir a LLC",
    title: "Wyoming, Novo México, Flórida ou Delaware: em qual estado abrir sua LLC",
    metaTitle: "Em qual estado abrir LLC: Wyoming, Novo México, Flórida ou Delaware | DestravaUSA",
    description:
      "Quem vende do Brasil costuma pagar menos em Wyoming ou no Novo México. Quem mora nos EUA abre no estado onde trabalha. Compare custo para abrir e para manter.",
    kicker: "Estados",
    answer:
      "Se você vende do Brasil e não tem operação física nos EUA, Wyoming e Novo México costumam sair mais baratos: US$ 390 e US$ 337 para abrir. Se você mora e trabalha nos EUA, abra no estado onde trabalha. Delaware só compensa para quem vai buscar investidor americano.",
    facts: [
      { v: "US$ 337", k: "para abrir no Novo México, o mais barato dos quatro" },
      { v: "US$ 160", k: "por ano para manter no Novo México" },
      { v: "50", k: "estados atendidos" },
    ],
    sections: [
      {
        h: "Quanto custa abrir e manter em cada estado?",
        html: `
<div class="tw"><table>
<thead><tr><th>Estado</th><th>Abrir (Essencial)</th><th>Manter por ano</th><th>Para quem faz sentido</th></tr></thead>
<tbody>
<tr><th>Wyoming</th><td>US$ 390</td><td>US$ 220</td><td>Quem vende do Brasil. É o mais escolhido.</td></tr>
<tr><th>Novo México</th><td>US$ 337</td><td>US$ 160</td><td>Quem quer o menor custo: não tem annual report.</td></tr>
<tr><th>Flórida</th><td>US$ 412</td><td>US$ 298,75</td><td>Quem mora ou opera na Flórida.</td></tr>
<tr><th>Delaware</th><td>US$ 397</td><td>US$ 460</td><td>Quem vai captar investimento nos EUA.</td></tr>
</tbody></table></div>
<p class="note">Abrir: pacote Essencial, com a taxa do estado. Manter: o que o estado cobra por ano mais US$ 160 do nosso serviço. Valores dos estados são aproximados.</p>`,
      },
      {
        h: "Vendo do Brasil: qual estado escolher?",
        html: `
<p>Sem escritório, estoque ou funcionário nos EUA, você pode abrir em qualquer estado. A escolha vira conta de custo.</p>
<ul>
<li><b>Wyoming</b> não tem imposto estadual sobre a renda e cobra US$ 60 de annual report. É o estado que bancos e plataformas mais veem em LLC de não residente.</li>
<li><b>Novo México</b> é o mais barato para manter, porque não cobra annual report.</li>
<li><b>Delaware</b> custa mais por ano (US$ 300 de imposto anual) e só se paga se um investidor ou advogado exigir.</li>
</ul>
<p>O estado não muda o imposto federal nem a obrigação do <a href="/llc-sem-movimento-precisa-declarar">Form 5472</a>.</p>`,
      },
      {
        h: "Moro nos EUA: posso abrir em Wyoming para pagar menos?",
        html: `
<p>Em geral não compensa. Se você mora e trabalha em Massachusetts, na Flórida ou em Nova Jersey, a empresa precisa estar registrada nesse estado para operar ali. Abrindo em Wyoming, você registra de novo no seu estado como empresa de fora e paga as duas taxas todo ano.</p>
<p>Para quem pega contrato, emite invoice e tem seguro no estado onde vive, o caminho é abrir a LLC direto nesse estado. A gente passa o total do seu estado antes de você pagar.</p>`,
      },
      {
        h: "Dá para mudar de estado depois?",
        html: `
<p>Dá, mas custa. Ou você transfere a LLC para o novo estado, quando os dois estados permitem, ou fecha uma e abre outra, com EIN e conta de banco novos. Sai mais barato escolher certo agora: conte para a gente onde você mora, onde estão seus clientes e o que vende.</p>`,
      },
    ],
    steps: {
      h: "Como decidir em 4 perguntas",
      items: [
        { t: "Você mora ou trabalha nos EUA?", d: "Se sim, abra no estado onde trabalha." },
        { t: "Tem estoque, escritório ou funcionário em algum estado?", d: "Se sim, é nesse estado que a empresa precisa estar registrada." },
        { t: "Vai buscar investidor americano?", d: "Se sim, Delaware. Se não, não pague por ele." },
        { t: "Nenhuma das anteriores?", d: "Wyoming ou Novo México. Wyoming é o mais usado; Novo México é o mais barato de manter." },
      ],
    },
    faqs: [
      { q: "Qual é o estado mais barato para abrir uma LLC?", a: "Dos quatro mais pedidos, o Novo México: US$ 337 para abrir no pacote Essencial e US$ 160 por ano para manter, porque o estado não cobra annual report." },
      { q: "Por que tanta gente escolhe Wyoming?", a: "Porque não tem imposto estadual sobre a renda, o custo anual é baixo (US$ 60 de annual report) e é um estado que bancos e plataformas já conhecem em empresas de não residentes." },
      { q: "O banco aceita LLC de qualquer estado?", a: "Sim. Mercury, Relay e Wise aceitam LLC de qualquer um dos 50 estados. O que eles avaliam é a atividade da empresa e os documentos." },
      { q: "Delaware é melhor para pagar menos imposto?", a: "Não para uma LLC pequena de não residente. Delaware cobra US$ 300 por ano e a vantagem dele está na estrutura para receber investimento." },
      { q: "Vocês abrem em outros estados?", a: "Sim, nos 50. O valor muda só pela taxa de registro de cada estado, e o total é informado antes do pagamento." },
    ],
    related: ["quanto-custa-abrir-llc", "llc-sem-movimento-precisa-declarar", "conta-bancaria-llc-morando-no-brasil"],
    cta: "Ver qual estado serve pra mim",
    waMsg: "Oi Eduardo, li o guia dos estados e quero ajuda para escolher o estado da minha LLC.",
  },

  {
    slug: "llc-sem-movimento-precisa-declarar",
    short: "LLC sem movimento precisa declarar? (Form 5472)",
    title: "LLC sem movimento precisa declarar? O que é o Form 5472",
    metaTitle: "LLC sem movimento precisa declarar? Form 5472, prazo e multa | DestravaUSA",
    description:
      "LLC de um dono estrangeiro entrega o Form 5472 com o Form 1120 pro forma todo ano em que houve transação entre dono e empresa, mesmo sem vendas. Prazo: 15 de abril. Multa: US$ 25.000.",
    kicker: "Obrigações anuais",
    answer:
      "Na maioria dos casos, sim. A LLC de um único dono estrangeiro entrega o Form 5472 junto com um Form 1120 pro forma em todo ano em que houve alguma transação entre o dono e a empresa, mesmo sem nenhuma venda. O prazo é 15 de abril e a multa por não entregar é de US$ 25.000.",
    facts: [
      { v: "15 de abril", k: "é o prazo de entrega, todo ano" },
      { v: "US$ 25.000", k: "de multa por formulário não entregue" },
      { v: "US$ 220", k: "por ano na manutenção em Wyoming, com o 5472 incluído" },
    ],
    sections: [
      {
        h: "Quem é obrigado a entregar o Form 5472?",
        html: `
<p>A LLC com <b>um único dono</b> que <b>não é residente fiscal dos EUA</b>. Para o IRS ela é uma empresa de dono estrangeiro e precisa informar, uma vez por ano, as transações entre a empresa e o dono.</p>
<p>O 5472 vai junto com um Form 1120 "pro forma": só o cabeçalho preenchido, sem cálculo de imposto. É uma declaração de informação. Entregar não significa pagar imposto.</p>`,
      },
      {
        h: "Minha LLC não vendeu nada. Preciso entregar mesmo assim?",
        html: `
<p>O que obriga não é a venda, é a transação entre você e a empresa. Estas contam:</p>
<ul>
<li>Você pagou do seu bolso a abertura da LLC ou a taxa do estado.</li>
<li>Você transferiu dinheiro seu para a conta da empresa.</li>
<li>Você tirou dinheiro da empresa para a sua conta pessoal.</li>
<li>Você pagou uma despesa da empresa com o seu cartão.</li>
</ul>
<p>Por isso quase toda LLC entrega já no primeiro ano: abrir a empresa é, por si só, uma transação. Só fica de fora o ano em que não houve absolutamente nada entre o dono e a empresa.</p>`,
      },
      {
        h: "Quais são os prazos e as multas do ano?",
        html: `
<div class="tw"><table>
<thead><tr><th>Obrigação</th><th>Para quem</th><th>Prazo</th><th>Se não cumprir</th></tr></thead>
<tbody>
<tr><th>Form 5472 + Form 1120 pro forma</th><td>IRS</td><td>15 de abril. Dá para pedir prorrogação até 15 de outubro</td><td>Multa de US$ 25.000 por formulário</td></tr>
<tr><th>Annual report de Wyoming</th><td>Estado</td><td>No mês de aniversário da empresa</td><td>O estado encerra a LLC</td></tr>
<tr><th>Annual report da Flórida</th><td>Estado</td><td>De 1º de janeiro a 1º de maio</td><td>Multa de atraso de US$ 400</td></tr>
<tr><th>Imposto anual de Delaware</th><td>Estado</td><td>1º de junho</td><td>Multa e juros</td></tr>
<tr><th>Agente registrado</th><td>Estado</td><td>Renovação anual</td><td>O estado encerra a LLC</td></tr>
</tbody></table></div>
<p class="note">O Novo México não cobra annual report. Prazos e multas são do IRS e dos estados e podem mudar.</p>`,
      },
      {
        h: "Como o Form 5472 é entregue?",
        html: `
<p>Para a LLC de dono estrangeiro, o envio é por fax ou correio para o IRS. Não é pelo sistema online usado pelas outras empresas. Os dados pedidos são o EIN, os dados do dono e o total de cada tipo de transação no ano.</p>
<p>Na DestravaUSA o Form 5472 está na manutenção anual (US$ 220 por ano em Wyoming) e no pacote VIP, que já cobre o primeiro ano. A gente avisa antes de cada vencimento pela Área do cliente.</p>`,
      },
      {
        h: "Esqueci de entregar. E agora?",
        html: `
<p>Entregue o quanto antes. O IRS pode retirar a multa quando há um motivo razoável para o atraso, mas isso é analisado caso a caso. Se a sua LLC tem anos em atraso, fale com um contador antes de enviar qualquer coisa.</p>
<p class="note">Este guia é informativo. A DestravaUSA não é escritório de contabilidade nem de advocacia e não dá aconselhamento tributário.</p>`,
      },
    ],
    steps: {
      h: "O que fazer todo ano para a LLC não tomar multa",
      items: [
        { t: "Guarde os extratos", d: "Anote toda entrada e saída entre você e a empresa: aportes, retiradas e despesas pagas do seu bolso." },
        { t: "Entregue o Form 5472 até 15 de abril", d: "Junto com o Form 1120 pro forma, referente ao ano anterior." },
        { t: "Pague o que o estado cobra", d: "Annual report ou imposto anual, na data do seu estado." },
        { t: "Renove o agente registrado", d: "Sem agente, o estado encerra a empresa." },
      ],
    },
    faqs: [
      { q: "LLC sem faturamento precisa declarar imposto nos EUA?", a: "Se ela tem um único dono estrangeiro e houve qualquer transação entre o dono e a empresa no ano, sim: Form 5472 com Form 1120 pro forma até 15 de abril. É uma declaração de informação, não de imposto a pagar." },
      { q: "Qual é a multa do Form 5472?", a: "US$ 25.000 por formulário não entregue, entregue fora do prazo ou incompleto." },
      { q: "Minha LLC tem dois sócios. Entrego o 5472?", a: "Em regra não. LLC com dois ou mais sócios é tratada como sociedade e entrega o Form 1065, com prazo em 15 de março. Confirme o seu caso com um contador." },
      { q: "Moro nos EUA e sou residente fiscal. Preciso do 5472?", a: "Em regra não. A LLC de um dono residente fiscal dos EUA entra na declaração pessoal do dono. Confirme com um contador." },
      { q: "Abri a LLC no fim do ano. Já tenho que entregar?", a: "Se houve transação entre você e a empresa naquele ano, como o pagamento da abertura, sim: a entrega é até 15 de abril do ano seguinte." },
    ],
    related: ["quanto-custa-abrir-llc", "qual-estado-abrir-llc", "ein-llc-prazo"],
    cta: "Quero regularizar minha LLC",
    waMsg: "Oi Eduardo, li o guia do Form 5472 e quero regularizar minha LLC.",
  },

  {
    slug: "conta-bancaria-llc-morando-no-brasil",
    short: "Conta da LLC na Mercury, Relay ou Wise morando no Brasil",
    title: "Como abrir a conta da LLC na Mercury, Relay ou Wise morando no Brasil",
    metaTitle: "Conta bancária da LLC morando no Brasil: Mercury, Relay ou Wise | DestravaUSA",
    description:
      "Dá para abrir a conta da LLC 100% online, sem SSN e sem ir aos EUA. Veja os documentos, a comparação entre Mercury, Relay e Wise e os erros que causam recusa.",
    kicker: "Banco",
    answer:
      "Dá para abrir 100% online, sem SSN e sem ir aos EUA. Mercury, Relay e Wise Business aceitam LLC de dono não residente. Você precisa de passaporte válido, do Articles of Organization, da carta do EIN e do Operating Agreement assinado. A aprovação final é sempre do banco.",
    facts: [
      { v: "100%", k: "online, sem viagem e sem SSN" },
      { v: "4", k: "documentos: passaporte, Articles, EIN e Operating Agreement" },
      { v: "US$ 590", k: "no pacote com a aplicação do banco pronta" },
    ],
    sections: [
      {
        h: "Mercury, Relay ou Wise: qual escolher?",
        html: `
<div class="tw"><table>
<thead><tr><th></th><th>Mercury</th><th>Relay</th><th>Wise Business</th></tr></thead>
<tbody>
<tr><th>O que é</th><td>Fintech. O dinheiro fica em bancos parceiros nos EUA</td><td>Fintech. O dinheiro fica em banco parceiro nos EUA</td><td>Conta em várias moedas. Não é banco</td></tr>
<tr><th>Custo</th><td>Conta sem mensalidade</td><td>Tem plano sem mensalidade</td><td>Sem mensalidade, com taxa única de abertura</td></tr>
<tr><th>Aceita dono sem SSN</th><td>Sim</td><td>Sim</td><td>Sim</td></tr>
<tr><th>Melhor para</th><td>Receber de Stripe e Shopify e pagar fornecedor em dólar</td><td>Separar o dinheiro em várias contas</td><td>Converter dólar para real e outras moedas</td></tr>
</tbody></table></div>
<p>Muita gente usa duas: Mercury ou Relay como conta principal e o Wise para trazer o dinheiro ao Brasil. Banco tradicional, como Chase e Bank of America, costuma exigir a ida a uma agência.</p>`,
      },
      {
        h: "Quais documentos o banco pede?",
        html: `
<ul>
<li><b>Passaporte válido.</b> RG e CNH brasileira não são aceitos.</li>
<li><b>Articles of Organization.</b> O registro da empresa no estado, com o carimbo de aprovado.</li>
<li><b>Carta do EIN.</b> A CP 575 ou a 147C. Veja <a href="/ein-llc-prazo">como sai o EIN</a>.</li>
<li><b>Operating Agreement assinado.</b> Mostra que você é o dono da LLC.</li>
</ul>
<p>O banco ainda pode pedir comprovante de endereço, um extrato da sua conta pessoal ou uma explicação do negócio. Tenha também a lista dos seus fornecedores e o país de cada um.</p>`,
      },
      {
        h: "O que mais causa recusa?",
        html: `
<ul>
<li><b>Descrição vaga do negócio.</b> "Consultoria" ou "e-commerce" sem dizer o que vende, para quem e como recebe.</li>
<li><b>Empresa sem presença online.</b> Sem site, loja ou perfil que mostre o que a empresa faz.</li>
<li><b>Dados que não batem.</b> Nome ou endereço diferentes entre o passaporte, o Articles e o formulário.</li>
<li><b>Atividade que o banco não atende.</b> Cada um tem a sua lista de setores restritos.</li>
</ul>
<p>O <a href="/guia-mercury">Guia Mercury</a> mostra a aplicação campo por campo, com exemplos do que escrever.</p>`,
      },
      {
        h: "E o Stripe e o Shopify Payments?",
        html: `
<p>Com a LLC, o EIN e a conta americana, você cadastra a empresa no Stripe e no Shopify Payments como empresa dos EUA. A Shopify costuma pedir comprovante de endereço da empresa: é para isso que servem o endereço comercial e o lease agreement do pacote Pronto pra Vender.</p>`,
      },
    ],
    steps: {
      h: "Passo a passo para abrir a conta",
      items: [
        { t: "Abra a LLC e tire o EIN", d: "Sem EIN não existe aplicação. Do pedido ao EIN são 4 a 8 dias úteis." },
        { t: "Assine o Operating Agreement", d: "Com data. Dá para assinar pelo celular." },
        { t: "Preencha a aplicação", d: "Dados da empresa, do dono e do negócio: o que vende, para quem e de onde vem o dinheiro." },
        { t: "Responda o banco rápido", d: "Se pedirem documento ou explicação, responda no mesmo dia. A decisão é do banco." },
      ],
    },
    faqs: [
      { q: "Preciso de SSN para abrir a conta da LLC?", a: "Não. Mercury, Relay e Wise Business aceitam dono estrangeiro com passaporte, sem SSN e sem ITIN." },
      { q: "Preciso ir aos EUA para abrir a conta?", a: "Não. Nos três a aplicação é online. Banco tradicional, como Chase e Bank of America, costuma exigir presença na agência." },
      { q: "A DestravaUSA garante a aprovação?", a: "Não. A gente prepara os documentos e a aplicação, mas a aprovação final é sempre do banco." },
      { q: "Fui recusado. Posso tentar de novo?", a: "Pode aplicar em outro banco. Antes, entenda o motivo: descrição do negócio, documentos ou atividade. Corrigir isso muda o resultado." },
      { q: "Como trago o dinheiro para o Brasil?", a: "O caminho mais usado é transferir da conta em dólar para o Wise e converter para reais na sua conta brasileira." },
    ],
    related: ["ein-llc-prazo", "quanto-custa-abrir-llc", "qual-estado-abrir-llc"],
    cta: "Quero a LLC com a conta",
    waMsg: "Oi Eduardo, li o guia da conta bancária e quero abrir minha LLC com a conta no banco.",
  },
];

export const guiaBySlug = (slug: string) => GUIAS.find((g) => g.slug === slug);
