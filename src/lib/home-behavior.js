// Comportamento da home (redesign v2): vídeo, público, preço por estado, efeitos. Gerado a partir da prévia.
const ASSETS='/home/';
export function initHome(){
  const root=document.querySelector('.home');
  const $=(s,el=root)=>el.querySelector(s), $$=(s,el=root)=>[...el.querySelectorAll(s)];
  const off=[]; const on=(el,ev,fn,opt)=>{el.addEventListener(ev,fn,opt);off.push(()=>el.removeEventListener(ev,fn,opt))};
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  // ?efeitos=1 no endereço força todos os efeitos, mesmo com "reduzir movimento" ligado no aparelho.
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/[?&]efeitos=1/.test(location.search);
  root.classList.add('js-on'); root.classList.toggle('calm',calm); if(fine)root.classList.add('js-fine');

  // título entra palavra por palavra
  const h1=$('h1.split'); let wi=0;
  const wrapWords=node=>[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';w.style.setProperty('--i',wi++);const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)});n.replaceWith(f)}
    else if(n.nodeType===1)wrapWords(n)});
  if(h1&&!h1.querySelector('.w')){wrapWords(h1);requestAnimationFrame(()=>requestAnimationFrame(()=>h1.classList.add('in')))}

  // menu do celular
  const burger=$('#burger');
  const menu=open=>{root.classList.toggle('menu-open',open);burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')};
  on(burger,'click',()=>menu(!root.classList.contains('menu-open')));
  $$('.mmenu a').forEach(a=>on(a,'click',()=>menu(false)));

  // ── WhatsApp: a mensagem muda com o público, o pacote e o estado ──
  const WA='https://wa.me/18572924040', wa=m=>WA+'?text='+encodeURIComponent(m);
  const AUD={
    br:{sub:'Receba em dólar numa conta americana e libere Stripe e Shopify Payments. Sem visto, sem viagem, sem SSN.',chips:['E-commerce','Infoproduto','SaaS','Serviços'],where:'Abrimos nos 50 estados. Wyoming, Novo México e Delaware são os mais escolhidos por quem vende do Brasil.',msg:'Oi Eduardo, vendo do Brasil e quero abrir minha LLC.'},
    us:{sub:'Pegue contrato direto com a construtora, emita invoice da sua empresa e pare de receber cheque no nome dos outros. Mesmo sem SSN ou ITIN.',chips:['Pintura','Drywall','Limpeza','Construção'],where:'Abrimos no estado onde você trabalha: Massachusetts, Flórida, Nova Jersey ou qualquer outro dos 50. O total do seu estado você sabe antes de pagar.',msg:'Oi Eduardo, moro nos EUA e quero abrir minha LLC.'}};
  const ST={
    wy:{n:'Wyoming',em:'em Wyoming',fee:103,year:60,yl:'US$ 60 de annual report'},
    nm:{n:'Novo México',em:'no Novo México',fee:50,year:0,yl:'sem annual report'},
    fl:{n:'Flórida',em:'na Flórida',fee:125,year:138.75,yl:'US$ 138,75 de annual report'},
    de:{n:'Delaware',em:'em Delaware',fee:110,year:300,yl:'US$ 300 de imposto anual'},
    xx:{n:'outro estado'}};
  let aud='br', st='wy';
  const money=v=>'US$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0});
  function links(){
    $$('a.wa').forEach(a=>{
      const plan=a.dataset.planName;
      a.href=wa(a.dataset.msg||(plan?`Oi Eduardo, quero abrir minha LLC no pacote ${plan}${st==='xx'?'':' '+ST[st].em}.`:AUD[aud].msg));
    });
  }
  function setAud(k){
    aud=k;
    $$('.seg button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.aud===k)));
    $('#audSub').textContent=AUD[k].sub;
    $('#audChips').innerHTML=AUD[k].chips.map(c=>`<span>${c}</span>`).join('');
    $('#audWhere span').textContent=AUD[k].where;
    links();
  }
  $$('.seg button').forEach(b=>on(b,'click',()=>setAud(b.dataset.aud)));

  // ── preço por estado (a taxa de Wyoming já está no valor base) ──
  function setState(k){
    st=k; const s=ST[k];
    $$('.states button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.st===k)));
    $$('[data-plan]').forEach(el=>{
      const base=+el.dataset.plan;
      el.textContent=k==='xx'?base+'+':base+(s.fee-ST.wy.fee);
    });
    $$('.plan .inc').forEach(el=>el.textContent=k==='xx'?'a partir de · total antes de pagar':'uma vez só · taxa do estado incluída');
    $('#stateNote').textContent=k==='xx'?'Atendemos os 50 estados. Você recebe o total exato do seu estado antes de pagar.':
      k==='wy'?'Valores para Wyoming, com a taxa de registro do estado incluída.':
      `Valores para ${s.n}: a taxa do estado é ${money(s.fee)}, ${s.fee>ST.wy.fee?money(s.fee-ST.wy.fee)+' a mais':money(ST.wy.fee-s.fee)+' a menos'} que em Wyoming.`;
    $('#keepVal').textContent=k==='xx'?'a partir de US$ 160':money(160+s.year);
    $('#keepNote').textContent=k==='xx'?'US$ 160 do serviço mais o que o seu estado cobrar por ano. Valores do estado podem ser reajustados sem aviso.':
      `${s.em[0].toUpperCase()+s.em.slice(1)}: US$ 160 do serviço + ${s.yl}. Valores do estado são aproximados e podem ser reajustados pelo estado sem aviso.`;
    links();
  }
  $$('.states button').forEach(b=>on(b,'click',()=>setState(b.dataset.st)));

  // ── depoimentos ──
  const clients=[
    {n:'Douglas',r:'Drywall · Massachusetts',t:'Ia perder um contrato de drywall por não ter LLC. Abriu a tempo e fechou o serviço.',v:'douglas',d:'0:16'},
    {n:'Juan',r:'Pintura · Rhode Island',t:'Abriu a empresa de pintura dele com a gente.',v:'juan',d:'0:25'},
    {n:'Osvaldo',r:'Pintura · Boston',t:'Empresa de pintura aberta rápido, sem dor de cabeça com papelada.',v:'osvaldo',d:'0:21'}];
  $('#walks').innerHTML=clients.map((c,i)=>`<figure class="walk rv" style="--d:${i}"><div class="walk-frame" data-cursor="Assistir"><video src="${ASSETS}${c.v}.mp4" poster="${ASSETS}${c.v}.jpg" preload="none" playsinline></video><button class="play" type="button" aria-label="Assistir ${c.n}, ${c.d}"><span><svg><use href="#play"/></svg></span></button><span class="dur">${c.d}</span></div><figcaption><b>${c.n}</b><small>${c.r}</small>${c.t}</figcaption></figure>`).join('')+
    `<div class="walk walk-cta rv" style="--d:3"><div class="walk-frame"><h3>O próximo pode ser o seu</h3><p>Manda seu nome e o estado. Em 4 a 8 dias úteis a empresa está aberta.</p><a class="btn btn-gold wa" href="#"><svg class="i"><use href="#wa"/></svg>Começar</a></div></div>`;

  // ── vídeo da primeira tela ──
  // Abre tocando sem som (prévia). Um toque reinicia com som, o botão some e
  // só fica a barra de progresso. Outro toque pausa. No fim, volta à prévia.
  const hero=$('#heroVideo'), card=$('#heroCard'), sound=$('#heroSound'), soundTxt=$('span',sound), bar=$('.vbar span',card);
  const stopOthers=v=>$$('video').forEach(o=>{if(o!==v&&o!==hero&&!o.paused)o.pause()});
  const preview=txt=>{card.classList.remove('live','paused');hero.muted=true;hero.loop=true;soundTxt.textContent=txt;card.dataset.cursor='Ouvir';hero.play().catch(()=>{})};
  const resume=()=>{card.classList.remove('paused');card.dataset.cursor='Pausar';hero.play().catch(()=>{})};
  const goLive=()=>{stopOthers(hero);hero.loop=false;hero.muted=false;hero.currentTime=0;card.classList.add('live');resume()};
  on(card,'click',()=>{
    if(!card.classList.contains('live'))return goLive();
    if(hero.paused)return resume();
    hero.pause();card.classList.add('paused');soundTxt.textContent='Continuar';card.dataset.cursor='Continuar';
  });
  on(hero,'timeupdate',()=>{bar.style.transform=`scaleX(${hero.duration?hero.currentTime/hero.duration:0})`});
  on(hero,'ended',()=>preview('Ver de novo · 37 s'));
  on(hero,'playing',()=>card.classList.add('ready'));
  if(hero.readyState>2)card.classList.add('ready');
  preview('Assistir com som · 37 s');

  // ── depoimentos e vídeo da multa: um de cada vez, com controles depois do play ──
  $$('.walk .play').forEach(btn=>on(btn,'click',()=>{
    const fig=btn.closest('.walk'), v=$('video',fig);
    stopOthers(v); if(card.classList.contains('live'))preview('Assistir com som · 37 s');
    fig.classList.add('playing'); $('.walk-frame',fig).removeAttribute('data-cursor'); v.controls=true; v.play();
  }));

  // ── revelar ao rolar ──
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  $$('.rv').forEach(el=>io.observe(el));

  // ── contagem dos números ──
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; cio.unobserve(e.target);
    const el=e.target, end=+el.dataset.count; if(calm){el.textContent=end;return}
    const t0=performance.now(), dur=1400;
    const tick=t=>{const p=Math.min(1,(t-t0)/dur);el.textContent=Math.round(end*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  }),{threshold:.6});
  $$('[data-count]').forEach(el=>cio.observe(el));

  // ── menu fixo, barra do celular, voltar ao topo e trilho dos passos ──
  const steps=$('#steps'), rail=$('.rail span',steps), stepEls=$$('.step',steps), dock=$('#dock'), totop=$('#totop'), fin=$('.final');
  let raf=0;
  const onScroll=()=>{ if(raf)return; raf=requestAnimationFrame(()=>{ raf=0;
    const y=scrollY, vh=innerHeight;
    root.classList.toggle('scrolled',y>12);
    $('.prog').style.setProperty('--sp',(y/Math.max(1,document.documentElement.scrollHeight-vh)).toFixed(4));
    const nearEnd=fin.getBoundingClientRect().top<vh*.9;
    dock.classList.toggle('show',y>vh*.7&&!nearEnd);
    totop.classList.toggle('show',y>vh*1.2);
    const r=steps.getBoundingClientRect();
    const p=Math.max(0,Math.min(1,(vh*.72-r.top)/(r.height||1)));
    rail.parentElement.style.setProperty('--p',p.toFixed(3));
    stepEls.forEach((s,i)=>s.classList.toggle('on',p>=i/stepEls.length+.04));
  })};
  on(window,'scroll',onScroll,{passive:true}); on(window,'resize',onScroll); onScroll();

  // ── efeitos de mouse (só no computador) ──
  if(fine){
    // cursor próprio só em cima dos vídeos ("Ouvir", "Pausar", "Assistir")
    const cur=$('#cursor'); let cx=0,cy=0,tx=0,ty=0,run=0;
    const loop=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.setProperty('--cx',cx+'px');cur.style.setProperty('--cy',cy+'px');run=cur.classList.contains('on')||Math.abs(tx-cx)>.5?requestAnimationFrame(loop):0};
    on(root,'pointermove',e=>{
      const t=e.target.closest('[data-cursor]'); tx=e.clientX; ty=e.clientY;
      if(t){if(!cur.classList.contains('on')){cx=tx;cy=ty}cur.textContent=t.dataset.cursor;cur.classList.add('on');if(!run)run=requestAnimationFrame(loop)}
      else cur.classList.remove('on');
    });
    on(root,'pointerleave',()=>cur.classList.remove('on'));
    // luz que segue o cursor nas áreas escuras
    $$('.spot').forEach(el=>{
      on(el,'pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');el.classList.add('lit')});
      on(el,'pointerleave',()=>el.classList.remove('lit'));
    });
    if(!calm){
    // botão magnético
    $$('.mag').forEach(el=>{
      on(el,'pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*10}px,${((e.clientY-r.top)/r.height-.5)*8}px)`});
      on(el,'pointerleave',()=>{el.style.transform=''});
    });
    // inclinação leve em cartões e na carta
    $$('.tilt').forEach(el=>{
      const rest=el.dataset.rest||'';
      on(el,'pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1100px) rotateY(${x*6}deg) rotateX(${-y*5}deg) translateY(-4px)`});
      on(el,'pointerleave',()=>{el.style.transform=rest});
    });
    }
  }

  setAud('br'); setState('wy');
  return ()=>{off.forEach(f=>f());io.disconnect();cio.disconnect();root.classList.remove('js-on','js-fine','calm','scrolled','menu-open')};
}
