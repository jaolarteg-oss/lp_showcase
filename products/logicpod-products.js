/* LogicPod Products — galería de enlaces independiente, sin dependencias. */
(function(){
'use strict';
window.LogicPodProducts={mount(root,options={}){
  const products=options.products||window.LOGICPOD_PRODUCTS||[];
  if(!products.length)return()=>{};
  const base=options.assetBase||'./assets/';
  const asset=file=>!file?'':/^(https?:|blob:|data:)/.test(file)?file:base+file;
  const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Admitimos rutas internas y URLs web; nunca ejecutamos destinos javascript:.
  const destination=value=>{
    const href=String(value||'').trim();
    if(/^\/(?!\/)/.test(href)||/^https?:\/\//i.test(href))return href;
    if(href&&!/^[a-z][a-z\d+.-]*:/i.test(href)&&!href.startsWith('//'))return href;
    return './';
  };
  const uid='lpp-'+Math.random().toString(36).slice(2,9);
  root.innerHTML=`<section class="lpp-products" aria-labelledby="${uid}-heading">
    <header class="lpp-heading"><div><h2 id="${uid}-heading">Productos<br><span>LogicPod.</span></h2></div><div class="lpp-intro"><p>Consulta funcionalidades y disponibilidad.</p></div></header>
    <div class="lpp-stage">
      <div class="lpp-cards" role="list" aria-label="Productos de LogicPod">
        ${products.map((p,i)=>`<article id="plataforma-${esc(p.id)}" tabindex="-1" class="lpp-card ${p.featured?'lpp-card-featured':''}" role="listitem"><a class="lpp-card-link" data-contact data-request-type="product" data-product="${esc(p.fullName||p.name)}" href="${esc(destination(p.href))}" aria-label="Consultar sobre ${esc(p.fullName||p.name)}">
          <img class="lpp-card-image" src="${esc(asset(p.image))}" alt="${esc(p.alt)}" decoding="async" ${i===0?'fetchpriority="high"':''}>
          <span class="lpp-card-shade"></span>

          <span class="lpp-card-bottom"><span class="lpp-card-brand">LogicPod</span><span class="lpp-card-name ${p.name.length>6?'lpp-long-name':''}">${esc(p.name)}</span>${p.description?`<span class="lpp-card-description">${esc(p.description)}</span>`:''}<span class="lpp-card-availability">${esc(p.availability)}</span><span class="lpp-card-action"><span>Consultar producto</span><span class="lpp-card-arrow"><img src="${esc(asset('arrow-up-right.svg'))}" width="18" height="18" alt="" aria-hidden="true"></span></span></span>
        </a></article>`).join('')}
      </div><p class="lpp-mobile-hint">Desliza para explorar los productos.</p>
    </div>

  </section>`;
  return()=>{root.innerHTML='';};
}};
})();
