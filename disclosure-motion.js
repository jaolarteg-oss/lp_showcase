/* Shared height/opacity transitions. Native disclosure semantics remain the fallback. */
(() => {
 'use strict';
 window.LogicPodMotion={create({element,expanded,onExpand,onCollapse,onState,duration=220}){
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let desired=expanded,animation=null,revision=0;
  function clear(){element.style.removeProperty('overflow');}
  function finish(open){clear();element.inert=!open;delete element.dataset.disclosureVisible;if(!open)onCollapse();}
  function set(open,{immediate=false}={}){
   const visible=desired||animation!==null;desired=Boolean(open);const generation=++revision;
   const start=element.getBoundingClientRect().height;
   const opacity=Number.parseFloat(getComputedStyle(element).opacity);
   animation?.cancel();animation=null;onState?.(desired);element.inert=!desired;
   if(desired)onExpand();
   const natural=element.scrollHeight+(element.offsetHeight-element.clientHeight);
   if(immediate||media.matches||typeof element.animate!=='function'||!Number.isFinite(natural)||natural<=0){finish(desired);return;}
   element.style.overflow='hidden';
   animation=element.animate([
    {height:(visible?start:0)+'px',opacity:visible&&Number.isFinite(opacity)?opacity:0},
    {height:(desired?natural:0)+'px',opacity:desired?1:0}
   ],{duration,easing:'cubic-bezier(.2,.65,.3,1)',fill:'both'});
   element.dataset.disclosureVisible='true';
   const current=animation;
   current.finished.then(()=>{
    if(generation!==revision)return;
    finish(desired);current.cancel();animation=null;delete element.dataset.disclosureVisible;
   }).catch(()=>{});
  }
  media.addEventListener('change',()=>set(desired,{immediate:true}));
  return {set,get expanded(){return desired;}};
 }};
})();
