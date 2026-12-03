/* Animate the answer, keeping each native summary available to mouse and keyboard. */
(() => {
 document.querySelectorAll('.faq-list details').forEach(details=>{
  const summary=details.querySelector('summary'),answer=details.querySelector('.faq-answer');
  if(!answer||!window.LogicPodMotion)return;
  const motion=window.LogicPodMotion.create({
   element:answer,expanded:details.hasAttribute('open'),
   onExpand:()=>{details.setAttribute('open','');},onCollapse:()=>{details.removeAttribute('open');},
   onState:open=>summary.setAttribute('aria-expanded',String(open))
  });
  summary.setAttribute('aria-expanded',String(details.hasAttribute('open')));
  summary.addEventListener('click',event=>{event.preventDefault();motion.set(!motion.expanded);});
 });
})();
