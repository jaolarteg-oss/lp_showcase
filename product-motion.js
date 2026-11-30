(() => {
 const story=document.querySelector('[data-product-story]');if(!story)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');let frame;
 const clamp=x=>Math.max(0,Math.min(1,x));
 function draw(){frame=0;const r=story.getBoundingClientRect();const p=reduce.matches?1:clamp((72-r.top)/Math.max(1,r.height-innerHeight+72));const drop=clamp(p/.35);const open=clamp((p-.35)/.35);const cards=clamp((p-.55)/.4);story.style.setProperty('--drop',`${-210*(1-drop)*(1-drop)}px`);story.style.setProperty('--lid',`${-84*open}px`);story.style.setProperty('--lid-angle',`${48*open}deg`);story.style.setProperty('--unfold',cards);story.style.setProperty('--card-scale',.35+.65*cards);}
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduce.addEventListener('change',schedule);draw();
})();
