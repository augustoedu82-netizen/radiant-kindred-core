/**
 * Meta (Facebook/Instagram) Pixel — Destrava USA
 *
 * Como ativar: cole o ID do Pixel (Gerenciador de Eventos > Fontes de dados > Pixel)
 * em META_PIXEL_ID. Enquanto estiver vazio, nada é carregado.
 *
 * Eventos enviados:
 * - PageView            → toda página carregada
 * - ViewContent         → visitante chegou na seção de preço (#planos)
 * - Contact             → clique em qualquer botão de WhatsApp (wa.me)
 * - Lead                → mesmo clique do WhatsApp, com o código do anúncio (persona)
 *
 * Rastreio de persona no WhatsApp: se o visitante veio de um anúncio com
 * ?utm_content=ECOM-03 (por exemplo), a mensagem pré-preenchida do WhatsApp
 * ganha "(ref ECOM-03)" no final. Assim o Eduardo sabe de qual anúncio/persona
 * o lead veio sem precisar perguntar.
 */
export const META_PIXEL_ID = "";

export function metaPixelScript(pixelId: string): string {
  if (!pixelId) return "";
  return `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');
fbq('track','PageView');
(function(){
  var params=new URLSearchParams(window.location.search);
  var KEY='dusa_ref';
  var ref=params.get('utm_content')||'';
  try{ if(ref){sessionStorage.setItem(KEY,ref);} else {ref=sessionStorage.getItem(KEY)||'';} }catch(_){}
  var campaign=params.get('utm_campaign')||'';

  var sawPricing=false;
  function checkPricing(){
    if(sawPricing)return;
    var el=document.getElementById('planos');
    if(!el)return;
    var r=el.getBoundingClientRect();
    if(r.top<window.innerHeight*0.8){
      sawPricing=true;
      fbq('track','ViewContent',{content_name:'precos_llc',content_category:'LLC'});
    }
  }
  window.addEventListener('scroll',checkPricing,{passive:true});
  setTimeout(checkPricing,1500);

  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me"]');
    if(!a)return;
    var data={content_name:'whatsapp',content_category:'LLC',value:1,currency:'BRL'};
    if(ref)data.ad_ref=ref;
    if(campaign)data.campaign=campaign;
    fbq('track','Contact',data);
    fbq('track','Lead',data);
    if(ref){
      try{
        var url=new URL(a.href);
        var text=url.searchParams.get('text')||'Olá Eduardo! Vim pelo site e quero saber sobre a LLC.';
        if(text.indexOf('(ref ')===-1){
          url.searchParams.set('text',text+' (ref '+ref+')');
          a.href=url.toString();
        }
      }catch(_){}
    }
  },true);
})();
`;
}
