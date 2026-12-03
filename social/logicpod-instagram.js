/* Instagram's official embed, loaded only when this section approaches the viewport. */
(() => {
 'use strict';
 const SCRIPT_ID='logicpod-instagram-script';
 let scriptPromise;
 function loadInstagram(){
  if(window.instgrm?.Embeds?.process)return Promise.resolve();
  if(scriptPromise)return scriptPromise;
  scriptPromise=new Promise((resolve,reject)=>{
   let script=document.getElementById(SCRIPT_ID);
   if(!script){script=document.createElement('script');script.id=SCRIPT_ID;script.src='https://www.instagram.com/embed.js';script.async=true;document.head.appendChild(script);}
   script.addEventListener('load',()=>window.instgrm?.Embeds?.process?resolve():reject(new Error('Instagram unavailable')),{once:true});
   script.addEventListener('error',()=>reject(new Error('Instagram unavailable')),{once:true});
  });
  return scriptPromise;
 }
 window.LogicPodInstagram={mount(root){
  const posts=[
   'https://www.instagram.com/p/DeAS59qyr-Z/',
   'https://www.instagram.com/p/DctzJfbS-xc/',
   'https://www.instagram.com/reel/DaEZp4ruKI4/',
   'https://www.instagram.com/reel/Dcg1QzBSbLS/',
   'https://www.instagram.com/reel/DW9iDkTjnR6/'
  ];
  root.innerHTML=`<section class="lp-social lp-instagram-section" aria-labelledby="logicpod-social-title">
   <header class="lp-social-heading"><div><p class="lp-eyebrow">DENTRO DE LOGICPOD</p><h2 class="lp-social-title" id="logicpod-social-title">Equipo y<br><span>novedades.</span></h2></div><div class="lp-social-intro"><p>Publicaciones de nuestros canales oficiales.</p></div></header>
   <div class="lp-instagram-region" role="region" aria-label="Publicaciones de LogicPod">
    <div class="lp-instagram-gallery" role="list" tabindex="0">
     ${posts.map((permalink,i)=>`<article class="lp-instagram-card${i===2?' is-center':''}" role="listitem" aria-label="Publicación ${i+1} de ${posts.length}" data-post="${i}" data-slot="${i-2}" style="grid-column:${i+1}">
      <div class="lp-instagram-shell" aria-busy="true"><div class="lp-instagram-frame"><blockquote class="instagram-media" data-instgrm-permalink="${permalink}" data-instgrm-version="14"><a href="${permalink}" target="_blank" rel="noopener noreferrer">Ver esta publicación en Instagram</a></blockquote></div></div>
      <p class="lp-instagram-status" role="status" hidden></p>
      <a class="lp-instagram-original inline-link" href="${permalink}" target="_blank" rel="noopener noreferrer">Ver esta publicación en Instagram <span aria-hidden="true">↗</span></a>
     </article>`).join('')}
    </div>
    <p class="lp-instagram-hint">Desliza para ver más publicaciones.</p>
   </div>
  </section>`;
  const section=root.querySelector('.lp-instagram-section');
  const items=[...root.querySelectorAll('.lp-instagram-card')].map(card=>({card,shell:card.querySelector('.lp-instagram-shell'),frame:card.querySelector('.lp-instagram-frame'),status:card.querySelector('.lp-instagram-status'),ready:false,timeout:0}));
  let started=false,destroyed=false,layoutFrame=0;
  const lifetime=new AbortController();
  const on=(target,type,fn,options={})=>target.addEventListener(type,fn,{...options,signal:lifetime.signal});
  function fit(){
   layoutFrame=0;if(destroyed)return;
   items.forEach(({shell,frame})=>{
    const available=shell.clientWidth;if(!available)return;
    const nativeWidth=Math.max(326,available),scale=available/nativeWidth;
    frame.style.width=`${nativeWidth}px`;frame.style.transform=`scale(${scale})`;
    shell.style.height=`${frame.offsetHeight*scale}px`;
   });
  }
  function scheduleFit(){if(!layoutFrame)layoutFrame=requestAnimationFrame(fit);}
  function unavailable(item){if(destroyed||item.ready)return;item.shell.setAttribute('aria-busy','false');item.status.hidden=false;item.status.textContent='La publicación no está disponible aquí. Puedes verla en Instagram.';}
  function completed(item){if(destroyed)return;item.ready=true;clearTimeout(item.timeout);item.status.hidden=true;item.shell.setAttribute('aria-busy','false');scheduleFit();}
  const tracked=new WeakSet();
  function trackFrames(){
   items.forEach(item=>item.frame.querySelectorAll('iframe').forEach(iframe=>{
    if(tracked.has(iframe))return;tracked.add(iframe);
    iframe.title='Publicación de LogicPod en Instagram';iframe.setAttribute('loading','lazy');
    on(iframe,'load',()=>completed(item),{once:true});
   }));scheduleFit();
  }
  const mutation=new MutationObserver(trackFrames);items.forEach(item=>mutation.observe(item.frame,{subtree:true,childList:true}));
  const size=typeof ResizeObserver==='function'?new ResizeObserver(scheduleFit):null;items.forEach(item=>{size?.observe(item.frame);size?.observe(item.shell)});
  const start=()=>{
   if(started||destroyed)return;started=true;nearby?.disconnect();
   items.forEach(item=>{item.status.hidden=false;item.status.textContent='Cargando publicación…';item.timeout=setTimeout(()=>unavailable(item),20000)});
   loadInstagram().then(()=>{if(destroyed)return;window.instgrm.Embeds.process();trackFrames();}).catch(()=>items.forEach(item=>{clearTimeout(item.timeout);unavailable(item)}));
  };
  const nearby=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))start();},{rootMargin:'400px 0px',threshold:0}):null;
  on(window,'resize',scheduleFit,{passive:true});fit();
  if(nearby)nearby.observe(section);else start();
  return()=>{destroyed=true;lifetime.abort();items.forEach(item=>clearTimeout(item.timeout));cancelAnimationFrame(layoutFrame);nearby?.disconnect();size?.disconnect();mutation.disconnect();root.innerHTML='';};
 }};
})();
