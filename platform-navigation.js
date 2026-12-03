/* Product discovery shares the gallery configuration and preserves native links. */
(() => {
 'use strict';
 const navigation=document.querySelector('.platform-navigation'),trigger=navigation.querySelector('.platform-trigger'),panel=document.getElementById('platform-menu'),list=panel.querySelector('.platform-menu-products');
 (window.LOGICPOD_PRODUCTS||[]).forEach(product=>{
  const link=document.createElement('a');link.href=(document.getElementById('productos')?'':'index.html')+'#plataforma-'+product.id;
  const name=document.createElement('strong');name.textContent=product.fullName||product.name;link.append(name);
  if(product.menuDescription){const detail=document.createElement('span');detail.className='platform-menu-description';detail.textContent=product.menuDescription;link.append(detail);}
  list.append(link);
 });
 const links=()=>[...panel.querySelectorAll('a')];
 const motion=window.LogicPodMotion.create({element:panel,expanded:false,onExpand:()=>{panel.hidden=false;},onCollapse:()=>{panel.hidden=true;},onState:open=>trigger.setAttribute('aria-expanded',String(open)),duration:200});
 function close(restore=false,immediate=false){motion.set(false,{immediate});if(restore)trigger.focus();}
 function open(){motion.set(true);}
 trigger.addEventListener('click',()=>motion.expanded?close():open());
 trigger.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();open();links()[0]?.focus();}});
 navigation.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&(motion.expanded||!panel.hidden)){event.preventDefault();event.stopPropagation();close(true);return;}
  if(!panel.contains(event.target))return;
  const items=links(),i=items.indexOf(event.target);let next;
  if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(i+1)%items.length;if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(i-1+items.length)%items.length;
  if(event.key==='Home')next=0;if(event.key==='End')next=items.length-1;
  if(next!==undefined){event.preventDefault();items[next].focus();}
 });
 panel.addEventListener('click',event=>{if(event.target.closest('a'))close();});
 document.addEventListener('click',event=>{if(!navigation.contains(event.target))close();});
 navigation.addEventListener('focusout',event=>{if(!navigation.contains(event.relatedTarget))close();});
 const mobileToggle=document.querySelector('[data-menu-toggle]');
 new MutationObserver(()=>{if(mobileToggle.getAttribute('aria-expanded')==='false')close(false,true);}).observe(mobileToggle,{attributes:true,attributeFilter:['aria-expanded']});
})();
