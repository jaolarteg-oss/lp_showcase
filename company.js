(() => {
 const form=document.querySelector('#diagnosis-form');if(!form)return;
 let pending=false;
 const status=form.querySelector('.form-status'),button=form.querySelector('[type="submit"]');
 const words={es:{sending:'Enviando solicitud…',success:'Tu solicitud fue recibida. Te enviamos una confirmación por correo.',received:'Tu solicitud fue recibida, pero no pudimos enviar el correo de confirmación. No necesitas enviarla de nuevo.',error:'No se pudo enviar la solicitud. Conservamos tus datos en el formulario para que puedas intentarlo de nuevo.',setup:'El envío todavía no está habilitado. Puedes escribirnos a info@logicpod.ca.',rate:'Se alcanzó el límite de intentos. Espera unos minutos antes de volver a enviar.',unconfirmed:'No pudimos confirmar el envío. Revisa tu correo antes de reintentar; conservamos tus datos.',fast:'Espera unos segundos antes de enviar la solicitud.'},en:{sending:'Sending request…',success:'Your request has been received. We sent you a confirmation email.',received:'Your request has been received, but we could not send the confirmation email. You do not need to submit it again.',error:'Your request could not be sent. Your details remain in the form so you can try again.',setup:'Submissions are not enabled yet. You can email us at info@logicpod.ca.',rate:'The attempt limit was reached. Wait a few minutes before submitting again.',unconfirmed:'We could not confirm delivery. Check your email before trying again; your details remain in the form.',fast:'Please wait a few seconds before submitting.'}};
 const dialog=document.getElementById('contact-dialog');
 const title=document.getElementById('contact-title'),context=document.getElementById('contact-context');
 const typeField=form.querySelector('[name="request_type"]'),productField=form.querySelector('[name="product"]');
 let opener=null,openedAt=Date.now();
 const descriptions={
  demo:['Solicitar una demo','Cuéntanos sobre tu operación para que el equipo pueda responder a tu solicitud.'],
  diagnosis:['Consultar diagnóstico','Comparte tus procesos, sistemas actuales y las integraciones que necesitas evaluar.'],
  product:['Consultar producto','Indica el producto y los requisitos de tu operación al contactar al equipo.'],
  contact:['Contactar con LogicPod','Cuéntanos sobre tu operación para que el equipo pueda responder a tu solicitud.']
 };
 function show(trigger,type='contact',product=''){
  if(!dialog)return;
  opener=trigger||document.activeElement;
  const kind=Object.hasOwn(descriptions,type)?type:'contact';
  dialog.dataset.requestType=kind;typeField.value=kind;productField.value=product;
  title.textContent=kind==='product'&&product?'Consultar '+product:descriptions[kind][0];
  context.textContent=descriptions[kind][1];
  if(!pending){
   status.textContent='';delete status.dataset.state;
   const ready=window.LogicPodMail?.isConfigured?window.LogicPodMail.isConfigured():true;
   button.disabled=!ready;if(!ready)say('setup');
  }
  openedAt=Date.now();
  if(!dialog.open){dialog.showModal();document.body.classList.add('contact-open');}
  window.LogicPodI18n?.refresh();
 }
 document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-contact],a.button[href*="#explorar"]');if(!trigger)return;
  event.preventDefault();
  let product=trigger.dataset.product||'';
  const href=trigger.getAttribute('href')||'';
  const match=href.match(/[#?&]product=([^&]*)/);if(match){try{product=decodeURIComponent(match[1]);}catch{}}
  show(trigger,trigger.dataset.requestType||(product?'product':'contact'),product);
 });
 dialog?.querySelector('[data-close-contact]')?.addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('close',()=>{document.body.classList.remove('contact-open');if(opener?.isConnected)opener.focus();});
 let backdropDown=false;
 function outside(event){const r=dialog.getBoundingClientRect();return event.target===dialog&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom);}
 dialog?.addEventListener('pointerdown',event=>{backdropDown=outside(event)});
 dialog?.addEventListener('click',event=>{if(backdropDown&&outside(event))dialog.close();backdropDown=false;});
 const deepLink=location.hash.match(/^#explorar\?product=(.*)$/);
 if(deepLink){let product='';try{product=decodeURIComponent(deepLink[1]);}catch{}show(null,'product',product);}

 function say(key){status.dataset.state=key;status.textContent=words[document.documentElement.lang.startsWith('en')?'en':'es'][key];}
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(pending||!form.reportValidity())return;
  if(form.querySelector('[name="website"]').value)return;
  if(Date.now()-openedAt<3000){say('fast');return;}
  const data=Object.fromEntries(new FormData(form));data.locale=document.documentElement.lang.startsWith('en')?'en':'es';data.started_at=openedAt;
  pending=true;button.disabled=true;form.setAttribute('aria-busy','true');say('sending');
  try{
   const result=await window.LogicPodMail.send(data);
   if(result.ok!==true){say(result.error==='not_configured'?'setup':result.error==='rate_limit'?'rate':result.error==='unconfirmed'?'unconfirmed':'error');return;}
   form.reset();say(result.confirmation===false?'received':'success');
  }catch{say('error');}
  finally{pending=false;button.disabled=false;form.removeAttribute('aria-busy');}
 });
 document.addEventListener('logicpod:languagechange',()=>{if(status.dataset.state)say(status.dataset.state)});
})();
