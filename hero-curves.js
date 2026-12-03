(() => {
  const hero=document.getElementById('inicio');
  const curves=hero?.querySelector('.hero-curves');
  if(!curves)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 760px)');
  let armed=true,frame=0;
  const reset=()=>{
    cancelAnimationFrame(frame);frame=0;
    curves.classList.remove('is-drawing');armed=true;
  };
  const play=()=>{
    if(!armed||reduced.matches)return;
    armed=false;
    frame=requestAnimationFrame(()=>{frame=0;curves.classList.add('is-drawing');});
  };
  const check=()=>{
    const rect=hero.getBoundingClientRect();
    const header=document.querySelector('body > .site-header')?.getBoundingClientRect().height||72;
    const visible=Math.max(0,Math.min(innerHeight,rect.bottom)-Math.max(header,rect.top));
    if(visible===0){reset();return;}
    if(visible/Math.min(rect.height,innerHeight-header)>=.2)play();
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)reset();
        else if(entry.intersectionRatio>=.2)play();
      }
    },{threshold:[0,.2],rootMargin:'-72px 0px 0px 0px'});
    observer.observe(hero);
  }else{
    addEventListener('scroll',check,{passive:true});
  }
  addEventListener('pageshow',event=>{if(event.persisted){reset();check();}});
  mobile.addEventListener('change',()=>{reset();check();});
  reduced.addEventListener('change',()=>{reset();check();});
  check();
})();
