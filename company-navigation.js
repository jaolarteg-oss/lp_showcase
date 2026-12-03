/* Place company content within the reading area beneath both sticky menus. */
(() => {
 const nav=document.querySelector('.company-page-nav');
 if(!nav)return;
 const links=[...nav.querySelectorAll('.company-topics a')];
 const sections=links.map(link=>document.getElementById(link.hash.slice(1))).filter(Boolean);
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const header=document.querySelector('.site-header');
 function contentBounds(section){
  // On narrow screens the working photo comes first; focus on the explanation.
  const content=section.querySelector('.company-split > div') || section.querySelector(':scope > .shell') || section;
  const children=[...content.children].filter(el=>el.getBoundingClientRect().height>0);
  const rects=(children.length?children:[content]).map(el=>el.getBoundingClientRect());
  const top=Math.min(...rects.map(rect=>rect.top));
  return {top:top+window.scrollY,height:Math.max(...rects.map(rect=>rect.bottom))-top};
 }
 function focusSection(hash,behavior='smooth'){
  const section=sections.find(section=>'#'+section.id===hash);
  if(!section)return;
  const headerHeight=header?.getBoundingClientRect().height||0;
  const occupied=headerHeight+nav.getBoundingClientRect().height;
  const viewport=window.innerHeight;
  const gap=Math.min(32,Math.max(16,viewport*.03));
  const available=Math.max(0,viewport-occupied-gap*2);
  const bounds=contentBounds(section);
  const readingTop=bounds.height<=available?occupied+(viewport-occupied-bounds.height)/2:occupied+gap;
  const max=Math.max(0,document.documentElement.scrollHeight-viewport);
  window.scrollTo({top:Math.max(0,Math.min(max,bounds.top-readingTop)),behavior:reduced()?'instant':behavior});
  links.forEach(link=>{if(link.hash===hash)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
 }
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||url.pathname!==location.pathname||!sections.some(section=>'#'+section.id===url.hash))return;
  event.preventDefault();
  if(location.hash!==url.hash)history.pushState(null,'',url.hash);
  focusSection(url.hash);
 });
 window.addEventListener('hashchange',()=>focusSection(location.hash));
 window.addEventListener('popstate',()=>focusSection(location.hash));
 const initial=()=>Promise.resolve(document.fonts?.ready).then(()=>requestAnimationFrame(()=>focusSection(location.hash,'instant')));
 if(document.readyState==='complete')initial();else window.addEventListener('load',initial,{once:true});
})();
