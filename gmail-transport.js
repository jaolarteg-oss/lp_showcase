/* Submit through a hidden frame and accept only Google's correlated confirmation. */
(() => {
 function endpoint(value){try{const url=new URL(value);return url.protocol==='https:'&&url.hostname==='script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)&&!url.search&&!url.hash?url.href:null;}catch{return null;}}
 function trustedOrigin(origin){try{const u=new URL(origin);return u.protocol==='https:'&&(u.hostname==='script.google.com'||u.hostname==='script.googleusercontent.com'||/^[a-z0-9-]+-script\.googleusercontent\.com$/.test(u.hostname));}catch{return false;}}
 function requestId(){const bytes=new Uint8Array(16);window.crypto.getRandomValues(bytes);return [...bytes].map(n=>n.toString(16).padStart(2,'0')).join('');}
 let last=null;
 function send(data){
  const url=window.LOGICPOD_EMAIL?.enabled===false?null:endpoint(window.LOGICPOD_EMAIL?.endpoint);
  if(!url)return Promise.resolve({ok:false,error:'not_configured'});
  const fingerprint=JSON.stringify(['name','email','company','monthly_order_volume','message','product','request_type'].map(k=>data[k]||''));
  if(!last||last.fingerprint!==fingerprint)last={fingerprint,id:requestId(),locale:data.locale};
  const id=last.id;
  return new Promise(resolve=>{
   const frame=document.createElement('iframe');frame.name='logicpod-mail-'+id;frame.title='LogicPod email delivery';frame.hidden=true;frame.setAttribute('aria-hidden','true');
   const post=document.createElement('form');post.hidden=true;post.method='POST';post.action=url;post.target=frame.name;
   const input=document.createElement('input');input.type='hidden';input.name='payload';input.value=JSON.stringify({...data,locale:last.locale,return_origin:location.origin,request_id:id});post.append(input);
   let settled=false;
   function finish(result){if(settled)return;settled=true;clearTimeout(timer);window.removeEventListener('message',received);frame.remove();post.remove();if(result.ok)last=null;resolve(result);}
   function received(event){const result=event.data;if(!trustedOrigin(event.origin)||!result||result.type!=='logicpod-mail-result'||result.version!==3||result.request_id!==id||typeof result.ok!=='boolean')return;finish({ok:result.ok,confirmation:result.confirmation===true,error:result.error||''});}
   const timer=setTimeout(()=>finish({ok:false,error:'unconfirmed'}),35000);
   window.addEventListener('message',received);
   document.body.append(frame,post);
   try{HTMLFormElement.prototype.submit.call(post);}catch{finish({ok:false,error:'delivery'});}
  });
 }
 window.LogicPodMail={send,isConfigured:()=>window.LOGICPOD_EMAIL?.enabled!==false&&Boolean(endpoint(window.LOGICPOD_EMAIL?.endpoint))};
})();
