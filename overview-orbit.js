/* Constant-speed travel on the existing rounded outline. No per-frame JS or scroll writes. */
export function roundedOrbit({x,y,width,height,radius,angle}){
 const r=Math.max(0,Math.min(radius,width/2,height/2)),w=width-2*r,h=height-2*r,q=Math.PI*r/2;
 const parts=[w,q,h,q,w,q,h,q],length=parts.reduce((a,b)=>a+b,0);
 const cx=x+width/2,cy=y+height/2,c=Math.cos(angle),s=Math.sin(angle);
 return {length,point(fraction){
  let distance=((fraction%1)+1)%1*length,index=0;
  while(index<7&&distance>parts[index])distance-=parts[index++];
  let px,py,a;
  switch(index){
   case 0:px=x+r+distance;py=y;break;
   case 1:a=-Math.PI/2+distance/r;px=x+width-r+r*Math.cos(a);py=y+r+r*Math.sin(a);break;
   case 2:px=x+width;py=y+r+distance;break;
   case 3:a=distance/r;px=x+width-r+r*Math.cos(a);py=y+height-r+r*Math.sin(a);break;
   case 4:px=x+width-r-distance;py=y+height;break;
   case 5:a=Math.PI/2+distance/r;px=x+r+r*Math.cos(a);py=y+height-r+r*Math.sin(a);break;
   case 6:px=x;py=y+height-r-distance;break;
   default:a=Math.PI+distance/r;px=x+r+r*Math.cos(a);py=y+r+r*Math.sin(a);
  }
  return {x:cx+(px-cx)*c-(py-cy)*s,y:cy+(px-cx)*s+(py-cy)*c};
 }};
}
export function orbitFrames(path,phase,width,height,samples=256){
 return Array.from({length:samples+1},(_,i)=>{
  const point=path.point(phase+i/samples);
  return {offset:i/samples,transform:`translate3d(${(point.x-width/2).toFixed(3)}px,${(point.y-height/2).toFixed(3)}px,0) rotate(-13deg)`};
 });
}
export function createOverviewOrbit(visual,env=window){
 const outline=visual.querySelector('.outline-one'),blocks=[...visual.querySelectorAll('.overview-block')];
 if(!outline||blocks.length!==4||blocks.some(block=>typeof block.animate!=='function'))return()=>{};
 const reduced=env.matchMedia('(prefers-reduced-motion: reduce)'),original=blocks.map(block=>block.getAttribute('style'));
 let animations=[],phases=null,lastLayout='',frame=0,visible=false;
 const sync=()=>animations.forEach(animation=>visible&&!env.document.hidden&&!reduced.matches?animation.play():animation.pause());
 const restore=()=>blocks.forEach((block,i)=>original[i]===null?block.removeAttribute('style'):block.setAttribute('style',original[i]));
 function build(){
  frame=0;
  if(reduced.matches){animations.forEach(animation=>animation.cancel());animations=[];restore();lastLayout='';return;}
  const style=env.getComputedStyle(outline),matrix=style.transform.match(/^matrix\(([^)]+)\)$/)?.[1].split(',').map(Number);
  const angle=matrix?Math.atan2(matrix[1],matrix[0]):-32*Math.PI/180;
  const sizes=blocks.map(block=>({width:block.offsetWidth,height:block.offsetHeight}));
  const geometry={x:outline.offsetLeft+.5,y:outline.offsetTop+.5,width:outline.offsetWidth-1,height:outline.offsetHeight-1,radius:Math.max(0,parseFloat(style.borderTopLeftRadius)-.5),angle};
  if(geometry.width<=0||geometry.height<=0||sizes.some(size=>!size.width||!size.height))return;
  const key=JSON.stringify([geometry,sizes]);if(key===lastLayout)return;
  const path=roundedOrbit(geometry);
  if(!phases)phases=blocks.map((block,i)=>{
   const center={x:block.offsetLeft+sizes[i].width/2,y:block.offsetTop+sizes[i].height/2};
   let best=0,nearest=Infinity;
   for(let sample=0;sample<512;sample++){
    const point=path.point(sample/512),distance=(point.x-center.x)**2+(point.y-center.y)**2;
    if(distance<nearest){nearest=distance;best=sample/512;}
   }
   return best;
  });
  const elapsed=Number(animations[0]?.currentTime)||0;
  const frames=sizes.map((size,i)=>orbitFrames(path,phases[i],size.width,size.height));
  animations.forEach(animation=>animation.cancel());
  animations=blocks.map((block,i)=>{
   Object.assign(block.style,{left:'0px',top:'0px',right:'auto',bottom:'auto',willChange:'transform'});
   const animation=block.animate(frames[i],{duration:56000,iterations:Infinity,easing:'linear',fill:'both'});
   animation.pause();animation.currentTime=elapsed;return animation;
  });
  lastLayout=key;sync();
 }
 const schedule=()=>{if(!frame)frame=env.requestAnimationFrame(build);};
 const resize=typeof env.ResizeObserver==='function'?new env.ResizeObserver(schedule):null;
 resize?.observe(visual);resize?.observe(outline);blocks.forEach(block=>resize?.observe(block));
 const observer=typeof env.IntersectionObserver==='function'?new env.IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0,rootMargin:'40px'}):null;
 if(observer)observer.observe(visual);else visible=true;
 env.addEventListener('resize',schedule,{passive:true});
 env.document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',schedule);
 build();
 return()=>{env.cancelAnimationFrame(frame);observer?.disconnect();resize?.disconnect();animations.forEach(animation=>animation.cancel());restore();env.removeEventListener('resize',schedule);env.document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',schedule);};
}
if(typeof document!=='undefined'){
 const visual=document.querySelector('.overview-visual');if(visual)createOverviewOrbit(visual);
}
