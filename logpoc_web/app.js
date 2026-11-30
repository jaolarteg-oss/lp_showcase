(() => {
  'use strict';

  const initialize = () => {
    const body = document.body;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealElements = [...document.querySelectorAll('[data-reveal]')];
    const header = document.querySelector('[data-header]');
    const scrollProgress = document.querySelector('[data-scroll-progress]');
    const menuToggle = document.querySelector('[data-menu-toggle]');
    const navigation = document.getElementById('main-nav');
    const flowDemo = document.getElementById('flow-demo');
    const demoToggle = document.querySelector('[data-demo-toggle]');
    const demoLabel = document.querySelector('[data-demo-label]');
    let revealObserver;
    let scrollFrame = 0;
    let userPausedDemo = false;

    const revealContent = () => {
      if (revealObserver) revealObserver.disconnect();
      const canAnimate = !reducedMotion.matches && 'IntersectionObserver' in window;
      body.classList.toggle('motion-ready', canAnimate);

      if (!canAnimate) {
        revealElements.forEach((element) => element.classList.add('is-visible'));
        return;
      }

      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

      revealElements.forEach((element) => {
        if (!element.classList.contains('is-visible')) revealObserver.observe(element);
      });
    };

    const setMenuOpen = (open, restoreFocus = false) => {
      if (!menuToggle || !navigation) return;
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      body.classList.toggle('menu-open', open);
      document.querySelectorAll('body > main, body > footer').forEach(element => { element.inert = open; });
      if (restoreFocus) menuToggle.focus();
    };

    if (menuToggle && navigation) {
      menuToggle.setAttribute('aria-controls', navigation.id);
      setMenuOpen(false);
      menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
      });
      navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenuOpen(false);
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && body.classList.contains('menu-open')) {
          setMenuOpen(false, true);
        }
      });
      document.addEventListener('click', (event) => {
        if (body.classList.contains('menu-open') &&
            !navigation.contains(event.target) && !menuToggle.contains(event.target)) {
          setMenuOpen(false);
        }
      });
    }

    const updateScroll = () => {
      scrollFrame = 0;
      if (body.hasAttribute('data-intro-scroll-y')) return;
      const scrollTop = Math.max(0, window.scrollY);
      if (header) header.classList.toggle('is-scrolled', scrollTop > 24);
      if (scrollProgress) {
        const availableScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = availableScroll > 0 ? Math.min(1, scrollTop / availableScroll) : 0;
        scrollProgress.style.transform = `scaleX(${progress})`;
      }
    };

    const scheduleScrollUpdate = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', () => {
      scheduleScrollUpdate();
      if (menuToggle && getComputedStyle(menuToggle).display === 'none') setMenuOpen(false);
    }, { passive: true });
    window.addEventListener('load', scheduleScrollUpdate, { once: true });
    if ('ResizeObserver' in window && scrollProgress) {
      new ResizeObserver(scheduleScrollUpdate).observe(body);
    }
    updateScroll();

    document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
      const tabs = [...tablist.querySelectorAll('[role="tab"][data-flow]')];
      if (!tabs.length) return;
      const compactTabs = window.matchMedia('(max-width: 640px)');
      const updateOrientation = () => {
        tablist.setAttribute('aria-orientation', compactTabs.matches ? 'horizontal' : 'vertical');
      };
      if (typeof compactTabs.addEventListener === 'function') {
        compactTabs.addEventListener('change', updateOrientation);
      } else {
        compactTabs.addListener(updateOrientation);
      }
      updateOrientation();

      const activateTab = (selectedTab, focus = false) => {
        tabs.forEach((tab) => {
          const selected = tab === selectedTab;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          const panel = document.getElementById(tab.getAttribute('aria-controls'));
          if (panel) panel.hidden = !selected;
        });
        if (flowDemo) flowDemo.dataset.active = selectedTab.dataset.flow;
        if (focus) selectedTab.focus();
      };

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => activateTab(tab));
        tab.addEventListener('keydown', (event) => {
          const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
          const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
          const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
          let nextIndex;
          if (event.key === nextKey) nextIndex = (index + 1) % tabs.length;
          if (event.key === previousKey) nextIndex = (index - 1 + tabs.length) % tabs.length;
          if (event.key === 'Home') nextIndex = 0;
          if (event.key === 'End') nextIndex = tabs.length - 1;
          if (nextIndex === undefined) return;
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        });
      });

      activateTab(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    });

    const stepButtons = [...document.querySelectorAll('button[data-step]')];
    const stepPanels = [...document.querySelectorAll('[data-step-panel]')];
    const processVisual = document.getElementById('process-visual');
    const activateStep = (step) => {
      stepButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.step === step));
      });
      stepPanels.forEach((panel) => {
        panel.hidden = panel.dataset.stepPanel !== step;
      });
      if (processVisual) processVisual.dataset.step = step;
    };

    stepButtons.forEach((button) => {
      button.addEventListener('click', () => activateStep(button.dataset.step));
    });
    if (stepButtons.length) {
      const initialStep = stepButtons.find((button) => button.getAttribute('aria-pressed') === 'true');
      activateStep((initialStep || stepButtons[0]).dataset.step);
    }

    const updateDemoMotion = () => {
      const paused = userPausedDemo || reducedMotion.matches;
      if (flowDemo) flowDemo.classList.toggle('is-paused', paused);
      if (demoToggle) {
        demoToggle.setAttribute('aria-pressed', String(paused));
        demoToggle.disabled = reducedMotion.matches;
        if (reducedMotion.matches) {
          demoToggle.title = 'Animación pausada según tu preferencia de movimiento reducido.';
        } else {
          demoToggle.removeAttribute('title');
        }
      }
      if (demoLabel) {
        demoLabel.textContent = reducedMotion.matches
          ? 'Movimiento reducido'
          : paused ? 'Reanudar animación' : 'Pausar animación';
      }
    };

    if (demoToggle && flowDemo) {
      demoToggle.addEventListener('click', () => {
        userPausedDemo = !userPausedDemo;
        updateDemoMotion();
      });
    }

    const updateMotionPreference = () => {
      revealContent();
      updateDemoMotion();
    };
    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', updateMotionPreference);
    } else {
      reducedMotion.addListener(updateMotionPreference);
    }
    updateMotionPreference();

    const dialog = document.getElementById('demo-dialog');
    if (dialog && typeof dialog.showModal === 'function') {
      let dialogOpener = null;
      let dialogDestination = null;
      let restoreOpener = true;
      document.querySelectorAll('[data-open-demo]').forEach((opener) => {
        opener.addEventListener('click', (event) => {
          event.preventDefault();
          if (dialog.open) return;
          dialogOpener = opener;
          dialogDestination = null;
          restoreOpener = true;
          setMenuOpen(false);
          dialog.showModal();
          body.classList.add('dialog-open');
        });
      });
      dialog.querySelectorAll('[data-close-demo]').forEach((closer) => {
        closer.addEventListener('click', () => {
          const destinationHash = closer.getAttribute('href');
          if (destinationHash && destinationHash.startsWith('#')) {
            restoreOpener = false;
            try {
              dialogDestination = document.getElementById(decodeURIComponent(destinationHash.slice(1)));
            } catch {
              dialogDestination = null;
            }
          }
          dialog.close();
        });
      });
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) {
          dialog.close();
        }
      });
      dialog.addEventListener('close', () => {
        body.classList.remove('dialog-open');
        if (dialogDestination && dialogDestination.isConnected) {
          const destination = dialogDestination.querySelector('h1, h2, h3, [role="heading"]') || dialogDestination;
          if (destination.getAttribute('tabindex') === null) {
            destination.setAttribute('tabindex', '-1');
            destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
          }
          destination.focus({ preventScroll: true });
        } else if (restoreOpener && dialogOpener && dialogOpener.isConnected) {
          dialogOpener.focus({ preventScroll: true });
        }
      });
    }
    body.classList.add('js');
    body.classList.remove('no-js');
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
