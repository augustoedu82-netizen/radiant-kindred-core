// Comportamento da home (vídeos, calculadora por estado, barra do WhatsApp). Gerado a partir do preview.
export function initHome(){
let ioR=null;

const WA='https://wa.me/18572924040';
const wa=m=>WA+'?text='+encodeURIComponent(m);
const DEF=wa('Oi Eduardo, quero abrir minha LLC nos EUA.');
document.querySelectorAll('a.wa').forEach(a=>{if(a.id!=='stateCta')a.href=DEF});

const clients=[
 {n:'Douglas',r:'Drywall · Massachusetts',t:'Ia perder um contrato de drywall por não ter LLC. Abriu a tempo e fechou o serviço.',v:'douglas',d:'0:16'},
 {n:'Juan',r:'Pintura · Rhode Island',t:'Abriu a empresa de pintura dele com a gente.',v:'juan',d:'0:25'},
 {n:'Osvaldo',r:'Pintura · Boston',t:'Empresa de pintura aberta rápido, sem dor de cabeça com papelada.',v:'osvaldo',d:'0:21'}];
document.getElementById('walks').innerHTML=clients.map(c=>`<figure class="walk"><div class="walk-frame"><video src="assets/${c.v}.mp4" poster="assets/${c.v}.jpg" preload="none" playsinline></video><button class="play" type="button" aria-label="Assistir ${c.n}, ${c.d}"><span><svg><use href="#play"/></svg></span></button><span class="dur">${c.d}</span></div><figcaption><b>${c.n}</b><span class="cap">${c.r}</span>${c.t}</figcaption></figure>`).join('')+
 `<a class="walk walk-cta" href="${DEF}"><div class="walk-frame"><span class="cap">Próximo vídeo</span><b>Pode ser o seu</b><span class="t">Manda seu nome e o estado. Em 4 a 8 dias úteis a empresa está aberta.</span><span class="btn btn-gold"><svg><use href="#wa"/></svg>Começar</span></div></a>`;
document.querySelectorAll('.walk .play').forEach(b=>b.addEventListener('click',()=>{const w=b.closest('.walk'),v=w.querySelector('video');document.querySelectorAll('.walk video').forEach(o=>{if(o!==v){o.pause()}});v.controls=true;w.classList.add('is-playing');v.play().catch(()=>{})}));

const steps=[
 ['Você manda seus dados','Passaporte, endereço e o nome da empresa. Uns 10 minutos, pelo WhatsApp.'],
 ['A gente prepara tudo','Documentos revisados antes de protocolar, pra não voltar com erro.'],
 ['Registro no estado','Protocolamos e acompanhamos até a aprovação.'],
 ['EIN e conta no banco','Pedimos o EIN, o "CNPJ americano", e preparamos a aplicação no banco.']];
document.getElementById('steps').innerHTML=steps.map((s,i)=>`<li><span class="num">Passo ${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');

const setup=[['Registro no estado','Articles of Organization, o documento que cria a empresa.'],['Operating Agreement','O contrato social da LLC, com as regras e o dono.'],['EIN','O número fiscal. Sem ele, banco nenhum abre conta.'],['Agente registrado, 1 ano','O endereço oficial que recebe as cartas do governo.'],['Endereço comercial','Nos EUA, com a correspondência digitalizada.'],['Abertura da conta','Aplicação pronta no Mercury, Relay ou Wise.']];
const yearly=[['Agente registrado','Renovação por mais 1 ano.'],['Annual report','A gente entrega no prazo. A taxa do estado entra no total acima.'],['Form 5472','A declaração de dono estrangeiro, obrigatória mesmo sem lucro.'],['Aviso de prazos','Você é avisado antes de cada vencimento, na Área do cliente.']];
const li=a=>a.map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('');
document.getElementById('setup').innerHTML=li(setup);document.getElementById('yearly').innerHTML=li(yearly);

const STATES=[['Wyoming',103,'Mais escolhido',60,'annual report'],['Novo México',50,'Sem annual report',0,''],['Flórida',125,'Pra quem opera nos EUA',138.75,'annual report'],['Delaware',110,'Pra quem busca investidor',300,'imposto anual do estado'],['Outro estado',null,'Os 50 estados',null,'']];
const YSERV=160,usdc=n=>'US$ '+(Number.isInteger(n)?n:n.toFixed(2).replace('.',','));
const yT=document.getElementById('yTotal'),yS=document.getElementById('ySplit');
const SERV=290,usd=n=>'US$ '+n;
const sEl=document.getElementById('states'),note=document.getElementById('stateNote'),cta=document.getElementById('stateCta'),tot=document.getElementById('total'),split=document.getElementById('split');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=393,raf=0;
const count=to=>{cancelAnimationFrame(raf);if(still){cur=to;tot.textContent=usd(to);return}const from=cur,t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/450),e=1-Math.pow(1-k,3);cur=Math.round(from+(to-from)*e);tot.textContent=usd(cur);if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
const pick=n=>{const st=STATES.find(x=>x[0]===n),fee=st[1],other=fee===null;
 sEl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===n));
 if(other){cancelAnimationFrame(raf);tot.textContent='US$ 290 +';split.textContent='taxa do estado, que a gente te passa antes';note.textContent='Abrimos nos 50 estados. Manda o seu e a gente confirma a taxa antes de você pagar.'}
 else{count(SERV+fee);split.textContent=usd(SERV)+' serviço + '+usd(fee)+' taxa do estado*';note.textContent=n+': '+usd(SERV)+' + '+usd(fee)+' = '+usd(SERV+fee)+' no total.'}
 const af=st[3],al=st[4];
 if(af===null){yT.innerHTML='US$ 160 +';yS.textContent='taxa anual do estado, que a gente te passa antes'}
 else if(af===0){yT.innerHTML='US$ 160<small>/ano</small>';yS.textContent=n+' não cobra annual report: só o serviço.'}
 else{yT.innerHTML=usdc(YSERV+af)+'<small>/ano</small>';yS.textContent='US$ 160 serviço + '+usdc(af)+' '+al+'*'}
 cta.querySelector('span').textContent=other?'Consultar meu estado':'Quero abrir em '+n;
 cta.href=wa(other?'Oi Eduardo, quero abrir minha LLC. Vocês atendem o meu estado?':'Oi Eduardo, quero abrir minha LLC em '+n+'.')};
sEl.innerHTML=STATES.map(x=>`<button type="button" data-s="${x[0]}">${x[0]}<small>${x[2]}</small></button>`).join('');
sEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.s)});pick('Wyoming');

const faqs=[
 ['Quanto fica no total?','US$ 290 do nosso serviço mais a taxa que o estado cobra pra registrar a empresa, paga direto ao estado. Valores aproximados: Wyoming US$ 103, Novo México US$ 50, Flórida US$ 125 e Delaware US$ 110. Pra outro estado, a gente te passa o valor antes de você pagar.'],
 ['Quanto custa manter por ano?','US$ 160 do nosso serviço mais o que o estado cobra por ano. Valores aproximados: Wyoming US$ 60 de annual report, Flórida US$ 138,75 de annual report, Delaware US$ 300 de imposto anual. Novo México não cobra annual report.'],
 ['Preciso ir aos EUA ou ter visto?','Não. É tudo remoto, sem visto, green card ou viagem. Estrangeiro pode ser dono de 100% de uma LLC.'],
 ['Vou pagar imposto nos EUA?','A LLC repassa o resultado pro dono. Em muitos casos de não residente sem atividade nos EUA não há imposto federal de renda, mas o Form 5472 é obrigatório todo ano. Cada caso é diferente: vale falar com um contador sobre o seu.'],
 ['Consigo abrir conta no banco de verdade?','Sim. Preparamos a documentação e a aplicação no Mercury, Relay ou Wise, que aceitam empresas de não residentes. A aprovação final é do banco.'],
 ['Como eu pago?','Por Pix ou Zelle.']];
document.getElementById('faq').innerHTML=faqs.map((f,i)=>`<details${i?'':' open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

const hv0=document.getElementById('heroVid'),hvid=hv0.querySelector('video');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){hvid.play().catch(()=>{})}
document.getElementById('soundBtn').addEventListener('click',()=>{hvid.loop=false;hvid.muted=false;hvid.currentTime=0;hvid.controls=true;hv0.classList.add('live');hv0.scrollIntoView({block:'start',behavior:'smooth'});hvid.play().catch(()=>{})});
document.getElementById('pmSteps').innerHTML=['Contrato assinado','Pagamento confirmado','Nome aprovado','LLC registrada no estado','EIN emitido','Operating Agreement','Conta bancária','Empresa pronta'].map((t,i)=>`<li class="${i<4?'d':i===4?'c':''}"><i>${i<4?'✓':''}</i>${t}</li>`).join('');
const lb=document.getElementById('lb'),lv=lb.querySelector('video');
document.querySelectorAll('[data-lb]').forEach(b=>b.addEventListener('click',()=>{lv.src=b.dataset.lb;lb.classList.add('on');lv.play().catch(()=>{})}));
const close=()=>{lv.pause();lb.classList.remove('on')};
lb.querySelector('button').addEventListener('click',close);lb.addEventListener('click',e=>{if(e.target===lb)close()});
const onKey=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',onKey);

if(!still){document.querySelector('.home').classList.add('js');ioR=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioR.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});document.querySelectorAll('.sec-head .rule').forEach(r=>ioR.observe(r))}
const bar=document.getElementById('mbar'),hero=document.getElementById('hero'),fin=document.querySelector('.final');
let hv=true,fv=false;const upd=()=>bar.classList.toggle('on',!hv&&!fv);
const ioH=new IntersectionObserver(([e])=>{hv=e.isIntersecting;upd()});ioH.observe(hero);
const ioF=new IntersectionObserver(([e])=>{fv=e.isIntersecting;upd()});ioF.observe(fin);

return ()=>{ioH.disconnect();ioF.disconnect();if(ioR)ioR.disconnect();document.removeEventListener('keydown',onKey)};
}
