(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame;
 const narrativeSections=[...document.querySelectorAll('#descubre, #vision')];
 const narrativeActive=new WeakMap();
 // Big Picture's middle-viewport trigger with immediate scroll response.
 function updateNarrativeState(){
  const middle=innerHeight/2;
  narrativeSections.forEach(el=>{
   const r=el.getBoundingClientRect();
   // A small mobile dead zone prevents direction changes from tiny scroll jitter.
   const tolerance=innerWidth<=760&&narrativeActive.get(el)?24:0;
   const active=reduced.matches||(r.top<=middle+tolerance&&r.bottom>=middle-tolerance);
   narrativeActive.set(el,active);
   el.classList.toggle('narrative-inactive',!active);
   el.classList.add('narrative-motion-ready');
  });
 }
 function update(){
  frame=0;
  updateNarrativeState();
  const rects=narrativeSections.map(el=>el.getBoundingClientRect());
  narrativeSections.forEach((el,index)=>{
   const r=rects[index];
   el.classList.toggle('narrative-background-ready',!reduced.matches);
   if(reduced.matches)return;
   // Keep each background anchored while preserving the hard section boundary.
   el.style.setProperty('--background-y',`${-r.top}px`);
   el.style.setProperty('--background-height',`${innerHeight+80}px`);
  });
 }
 function scheduleNarrativeUpdate(){
  if(!frame)frame=requestAnimationFrame(update);
 }
 addEventListener('scroll',scheduleNarrativeUpdate,{passive:true});
 addEventListener('resize',scheduleNarrativeUpdate,{passive:true});
 addEventListener('pageshow',scheduleNarrativeUpdate);
 reduced.addEventListener('change',()=>{updateNarrativeState();scheduleNarrativeUpdate();});
 updateNarrativeState();
 update();
 const language=document.querySelector('#site-language');
 const languageControl=language.closest('.language-control');
 const languageOptions=document.querySelector('#language-options');
 const options=[...languageOptions.querySelectorAll('[data-language]')];
 const languageLabel=language.querySelector('[data-language-label]');
 function closeLanguages(restoreFocus=false){languageOptions.hidden=true;language.setAttribute('aria-expanded','false');if(restoreFocus)language.focus();}
 function openLanguages(index=options.findIndex(option=>option.dataset.language===language.value)){languageOptions.hidden=false;language.setAttribute('aria-expanded','true');options[Math.max(0,index)].focus();}
 language.addEventListener('click',()=>languageOptions.hidden?openLanguages():closeLanguages());
 language.addEventListener('keydown',event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();openLanguages(event.key==='ArrowUp'?options.length-1:0);}});
 options.forEach((option,index)=>{
  option.addEventListener('click',()=>{language.value=option.dataset.language;languageLabel.textContent=option.querySelector('span').textContent;language.setAttribute('aria-label',`Idioma: ${languageLabel.textContent}`);options.forEach(item=>item.setAttribute('aria-selected',String(item===option)));language.dispatchEvent(new Event('change'));closeLanguages(true);});
  option.addEventListener('keydown',event=>{let next;if(event.key==='ArrowDown')next=(index+1)%options.length;if(event.key==='ArrowUp')next=(index-1+options.length)%options.length;if(event.key==='Home')next=0;if(event.key==='End')next=options.length-1;if(next!==undefined){event.preventDefault();options[next].focus();}});
 });
 document.addEventListener('click',event=>{if(!languageControl.contains(event.target))closeLanguages();});
 languageControl.addEventListener('keydown',event=>{if(event.key==='Escape'&&!languageOptions.hidden){event.preventDefault();event.stopPropagation();closeLanguages(true);}});
 languageControl.addEventListener('focusout',event=>{if(!languageControl.contains(event.relatedTarget))closeLanguages();});
 const mobileMenuToggle=document.querySelector('[data-menu-toggle]');new MutationObserver(()=>{if(mobileMenuToggle.getAttribute('aria-expanded')==='false')closeLanguages();}).observe(mobileMenuToggle,{attributes:true,attributeFilter:['aria-expanded']});
 const dialog=document.querySelector('#contact-dialog');let opener=null;
 document.querySelectorAll('[data-contact]').forEach(button=>button.addEventListener('click',e=>{
  e.preventDefault();opener=button;
  const diagnosis=button.dataset.requestType==='diagnosis';
  const product=button.dataset.product||'';
  dialog.dataset.requestType=button.dataset.requestType||'contact';
  dialog.querySelector('#contact-title').textContent=product?'Consultar '+product:diagnosis?'Consultar diagnóstico':'Contactar con LogicPod';
  dialog.querySelector('#contact-context').textContent=product?'Indica el producto y los requisitos de tu operación al contactar al equipo.':diagnosis?'Comparte tus procesos, sistemas actuales y las integraciones que necesitas evaluar.':'Canales oficiales para consultas sobre productos y servicios.';
  dialog.showModal();
 }));dialog.querySelector('[data-close-contact]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
})();
