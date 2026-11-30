/* LogicPod Social — componente sin dependencias. */
(function () {
'use strict';
window.LogicPodSocial = {
  mount(root, options = {}) {
    const reels = options.reels || window.LOGICPOD_REELS || [];
    if (!reels.length) return () => {};
    const assetBase = options.assetBase || './assets/';
    const url = file => !file ? '' : /^(https?:|blob:|data:)/.test(file) ? file : assetBase + file;
    const icon = (name, cls = '') => `<img class="lp-icon ${cls}" src="${url(name + '.svg')}" width="20" height="20" alt="" aria-hidden="true">`;
    const safe = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const uid = 'lp-' + Math.random().toString(36).slice(2, 9);
    const abort = new AbortController();
    const on = (target, type, fn, opts = {}) => target.addEventListener(type, fn, {...opts, signal: abort.signal});
    let index = Math.min(2, reels.length - 1), paused = false, active = null, closing = false, previousFocus = null;
    let activeVideo = null, activeCard = null, originalStyle = '', animation = null, destroyed = false;
    let touchStart = null, galleryVisible = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    paused = reduced.matches;
    root.innerHTML = `
<section class="lp-social" aria-labelledby="${uid}-title">
  <header class="lp-social-heading">
    <div><p class="lp-eyebrow">DENTRO DE LOGICPOD</p><h2 class="lp-social-title" id="${uid}-title">Conoce más<br>de <span>nosotros.</span></h2></div>
    <div class="lp-social-intro"><p>Detrás de cada proceso,<br> hay mucho que contar.</p><span>${icon('speaker-slash')} Dale play a nuestra historia.</span></div>
  </header>
  <div class="lp-gallery-region" aria-roledescription="carrusel" aria-label="Videos de LogicPod">
    <div class="lp-gallery">
    ${reels.map((r,i) => `<article class="lp-reel" data-index="${i}">
      <div class="lp-video-shell"><video class="lp-preview-video" src="${safe(url(r.src))}" poster="${safe(url(r.poster))}" muted loop playsinline preload="auto" ${paused ? '' : 'autoplay'} aria-label="${safe(r.title)}"></video>
      <button class="lp-reel-open" type="button" aria-label="Ampliar video: ${safe(r.title)}" aria-haspopup="dialog"><span class="lp-card-top"><span class="lp-platform">${icon(r.platform === 'LinkedIn' ? 'linkedin-logo' : 'instagram-logo')}${safe(r.platform)}</span>${r.demo ? '<span class="lp-demo">DEMO</span>' : ''}</span><span class="lp-play-center">${icon('play')}</span><span class="lp-card-bottom"><span class="lp-category">${safe(r.category)}</span><span class="lp-card-title">${safe(r.title)}</span><span class="lp-card-footer"><span>Ver la historia</span><span class="lp-expand">${icon('arrows-out')}</span></span></span></button>
      <span class="lp-load-error" hidden>Este video no está disponible.</span>
      </div>
    </article>`).join('')}
    </div>
    <button class="lp-carousel-arrow lp-prev" type="button" aria-label="Videos anteriores">${icon('arrow-left')}</button>
    <button class="lp-carousel-arrow lp-next" type="button" aria-label="Videos siguientes">${icon('arrow-right')}</button>
  </div>
  <footer class="lp-gallery-footer">
    <button class="lp-pause" type="button" aria-pressed="${paused}">${icon(paused ? 'play' : 'pause')}<span>${paused ? 'Reproducir videos' : 'Pausar videos'}</span></button>
    <div class="lp-pagination" role="group" aria-label="Seleccionar video">${reels.map((r,i) => `<button type="button" class="lp-dot" data-to="${i}" aria-label="Ver video ${i+1}: ${safe(r.title)}" aria-pressed="${i === index}"><span></span></button>`).join('')}</div>
    <div class="lp-gallery-counter" aria-live="polite"><strong class="lp-current">${String(index+1).padStart(2,'0')}</strong><span>/ ${String(reels.length).padStart(2,'0')}</span></div>
  </footer>
</section>
<dialog class="lp-viewer" aria-labelledby="${uid}-viewer-title" aria-describedby="${uid}-viewer-help">
  <div class="lp-viewer-backdrop"></div>
  <div class="lp-viewer-layout"><div class="lp-viewer-stage"></div><div class="lp-viewer-info"><p class="lp-eyebrow">UNA MIRADA A NUESTRO MUNDO</p><h2 id="${uid}-viewer-title"></h2><p class="lp-viewer-category"></p><a class="lp-social-original" target="_blank" rel="noopener noreferrer" hidden>Ver publicación original ${icon('arrow-up-right')}</a><p id="${uid}-viewer-help">Cierra el video para volver a explorar.</p></div></div>
  <button class="lp-viewer-close" type="button" aria-label="Cerrar video">${icon('x')}</button>
</dialog>`;
    const section = root.querySelector('.lp-social'), gallery = root.querySelector('.lp-gallery');
    const cards = [...root.querySelectorAll('.lp-reel')];
    const videos = [...root.querySelectorAll('.lp-preview-video')];
    const dialog = root.querySelector('.lp-viewer'), stage = dialog.querySelector('.lp-viewer-stage');
    const closeButton = dialog.querySelector('.lp-viewer-close');
    const dots = [...root.querySelectorAll('.lp-dot')];
    const playSafe = v => { const p = v.play(); if (p) p.catch(() => {}); };
    function syncPlayback() {
      videos.forEach(v => {
        if (v === activeVideo) return;
        v.muted = true;
        if (paused || document.hidden || !galleryVisible) v.pause(); else playSafe(v);
      });
    }
    function positions() {
      cards.forEach((c,i) => {
        let delta = i - index;
        if (delta > reels.length / 2) delta -= reels.length;
        if (delta < -reels.length / 2) delta += reels.length;
        c.dataset.slot = delta;
        c.classList.toggle('is-center', delta === 0);
        c.classList.toggle('is-hidden', Math.abs(delta) > 2);
        c.inert = Math.abs(delta) > 2 || (section.clientWidth <= 600 && Math.abs(delta) > 1);
        c.style.setProperty('--slot', delta);
      });
      dots.forEach((d,i) => d.setAttribute('aria-pressed', String(i === index)));
      root.querySelector('.lp-current').textContent = String(index+1).padStart(2,'0');
    }
    function move(n) { if (active !== null) return; index = (n + reels.length) % reels.length; positions(); }
    positions();
    videos.forEach((v,i) => {
      v.muted = true; v.defaultMuted = true;
      on(v, 'error', () => { cards[i].querySelector('.lp-load-error').hidden = false; });
      on(cards[i].querySelector('.lp-reel-open'), 'click', () => open(i));
    });
    function open(i) {
      if (active !== null || closing) return;
      previousFocus = document.activeElement;
      active = i; activeCard = cards[i]; activeVideo = videos[i];
      const v = activeVideo, r = reels[i], from = v.getBoundingClientRect();
      originalStyle = v.getAttribute('style') || '';
      dialog.querySelector('h2').textContent = r.title;
      dialog.querySelector('.lp-viewer-category').textContent = r.category + ' · ' + r.platform + (r.demo ? ' · Video de muestra' : '');
      const link = dialog.querySelector('.lp-social-original');
      link.hidden = !/^https:\/\//.test(r.socialUrl || '');
      if (!link.hidden) link.href = r.socialUrl;
      dialog.showModal();
      section.inert = true;
      document.documentElement.classList.add('lp-modal-open');
      activeCard.classList.add('is-open');
      stage.appendChild(v);
      v.classList.add('lp-expanded-video');
      v.controls = true; v.muted = false;
      v.setAttribute('aria-label', r.title);
      // Reutilizamos el mismo <video>: conserva el tiempo y el clic habilita audio.
      playSafe(v);
      const to = stage.getBoundingClientRect();
      if (!reduced.matches) {
        animation = v.animate([
          {transform: `translate(${from.x-to.x}px, ${from.y-to.y}px) scale(${from.width/to.width}, ${from.height/to.height})`,borderRadius:'18px'},
          {transform:'translate(0,0) scale(1,1)',borderRadius:'20px'}
        ], {duration:600,easing:'cubic-bezier(.16,1,.3,1)'});
      }
      dialog.classList.add('is-visible');
      closeButton.focus({preventScroll:true});
    }
    async function close() {
      if (active === null || closing) return;
      closing = true;
      const v = activeVideo, card = activeCard;
      // El sonido se apaga al instante, antes de comenzar el cierre.
      v.muted = true; v.controls = false;
      if (animation) { animation.cancel(); animation = null; }
      dialog.classList.remove('is-visible');
      const from = v.getBoundingClientRect(), to = card.querySelector('.lp-video-shell').getBoundingClientRect();
      if (!reduced.matches) {
        animation = v.animate([
          {transform:'translate(0,0) scale(1,1)',borderRadius:'20px'},
          {transform:`translate(${to.x-from.x}px, ${to.y-from.y}px) scale(${to.width/from.width}, ${to.height/from.height})`,borderRadius:'18px'}
        ], {duration:420,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});
        try { await animation.finished; } catch (_) {}
      }
      if (destroyed) return;
      card.querySelector('.lp-video-shell').prepend(v);
      if (animation) { animation.cancel(); animation = null; }
      v.classList.remove('lp-expanded-video');
      v.setAttribute('style',originalStyle);
      card.classList.remove('is-open');
      dialog.close(); section.inert = false;
      document.documentElement.classList.remove('lp-modal-open');
      active = null; activeVideo = null; activeCard = null; closing = false;
      syncPlayback();
      previousFocus?.focus({preventScroll:true});
    }
    on(closeButton,'click',close);
    on(dialog,'cancel',e => { e.preventDefault(); close(); });
    on(dialog.querySelector('.lp-viewer-backdrop'),'click',close);
    on(root.querySelector('.lp-prev'),'click',()=>move(index-1));
    on(root.querySelector('.lp-next'),'click',()=>move(index+1));
    dots.forEach((d,i)=>on(d,'click',()=>move(i)));
    on(gallery,'keydown',e=>{
      if (e.key === 'ArrowRight') { e.preventDefault(); move(index+1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(index-1); }
    });
    on(gallery,'touchstart',e=>{touchStart=e.touches[0];},{passive:true});
    on(gallery,'touchend',e=>{
      if (!touchStart || active !== null) return;
      const dx=e.changedTouches[0].clientX-touchStart.clientX, dy=e.changedTouches[0].clientY-touchStart.clientY;
      if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4) move(index+(dx<0?1:-1));
      touchStart=null;
    },{passive:true});
    on(root.querySelector('.lp-pause'),'click',e=>{
      paused=!paused;
      const button=e.currentTarget;
      button.setAttribute('aria-pressed',String(paused));
      button.innerHTML=icon(paused?'play':'pause')+`<span>${paused?'Reproducir videos':'Pausar videos'}</span>`;
      syncPlayback();
    });
    on(document,'visibilitychange',()=>{ if (document.hidden && activeVideo) { activeVideo.muted=true; activeVideo.pause(); } syncPlayback(); });
    const observer=new IntersectionObserver(([entry])=>{galleryVisible=entry.isIntersecting;syncPlayback();},{threshold:0.05});
    observer.observe(section);
    const resizeObserver = new ResizeObserver(positions);
    resizeObserver.observe(section);
    syncPlayback();
    return () => {
      destroyed=true; abort.abort(); observer.disconnect(); resizeObserver.disconnect();
      videos.forEach(v=>{v.muted=true;v.pause();});
      if (animation) animation.cancel();
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('lp-modal-open');
      root.innerHTML='';
    };
  }
};
})();
