/* ==========================================================================
   Interações da Landing Page — Imóvel São Lucas, Volta Redonda (RJ)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. HEADER COM TRANSIÇÃO SUAVE AO ROLAR
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     2. ANIMAÇÃO AÉREA 3D COM CROSSFADE SUAVE EM LOOP CONTÍNUO
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.aerial-slide'));
  const tabs = Array.from(document.querySelectorAll('.scene-tab'));
  const liveLabel = document.getElementById('aerialLiveLabel');
  const toggleBtn = document.getElementById('aerialToggle');
  const toggleText = document.getElementById('aerialToggleText');
  const toggleIcon = document.getElementById('aerialToggleIcon');

  if (slides.length > 0 && tabs.length === slides.length) {
    const HOLD_MS = 3800; // 3,8 segundos de permanência por proposta + crossfade suave via CSS
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let current = 0;
    let isPlaying = !prefersReduced;
    let elapsed = 0;
    let lastTick = performance.now();

    function setScene(index) {
      current = (index + slides.length) % slides.length;
      elapsed = 0;
      slides.forEach((s, i) => {
        s.classList.toggle('is-active', i === current);
      });
      tabs.forEach((t, i) => {
        const active = i === current;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        const bar = t.querySelector('.scene-tab__bar');
        if (bar) bar.style.width = active && !isPlaying ? '100%' : '0%';
      });
      if (liveLabel) {
        liveLabel.textContent = slides[current].dataset.label || '';
      }
    }

    function updateToggleUI() {
      if (!toggleBtn || !toggleText || !toggleIcon) return;
      toggleBtn.setAttribute('aria-pressed', isPlaying ? 'false' : 'true');
      toggleBtn.setAttribute('aria-label', isPlaying ? 'Pausar alternância automática' : 'Retomar alternância automática');
      toggleText.textContent = isPlaying ? 'Pausar' : 'Reproduzir';
      toggleIcon.innerHTML = isPlaying
        ? '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>'
        : '<polygon points="6,4 20,12 6,20"></polygon>';
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        setScene(idx);
        lastTick = performance.now();
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        lastTick = performance.now();
        updateToggleUI();
        if (!isPlaying) {
          const activeBar = tabs[current].querySelector('.scene-tab__bar');
          if (activeBar) activeBar.style.width = '100%';
        }
      });
    }

    // Pausa o loop se a aba ficar em segundo plano (economiza bateria no celular)
    document.addEventListener('visibilitychange', () => {
      lastTick = performance.now();
    });

    function tick(now) {
      const dt = Math.min(now - lastTick, 120);
      lastTick = now;
      if (isPlaying && !document.hidden) {
        elapsed += dt;
        const pct = Math.min((elapsed / HOLD_MS) * 100, 100);
        const activeBar = tabs[current].querySelector('.scene-tab__bar');
        if (activeBar) activeBar.style.width = pct + '%';
        if (elapsed >= HOLD_MS) {
          setScene(current + 1);
        }
      }
      requestAnimationFrame(tick);
    }

    setScene(0);
    updateToggleUI();
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     3. LIGHTBOX FULL-SCREEN PARA GALERIA DE FOTOS REAIS
     ------------------------------------------------------------------------ */
  const galleryPhotos = [
    { src: './assets/photos/01-fachada.webp', fallback: './assets/photos/01-fachada.jpg', caption: 'Fachada principal e varanda frontal' },
    { src: './assets/photos/02-terreno-vista.webp', fallback: './assets/photos/02-terreno-vista.jpg', caption: 'Vista ampla do terreno frontal (10 × 35 m)' },
    { src: './assets/photos/03-garagem.webp', fallback: './assets/photos/03-garagem.jpg', caption: 'Garagem coberta e área externa frontal' },
    { src: './assets/photos/05-sala.webp', fallback: './assets/photos/05-sala.jpg', caption: 'Sala de estar com parede em pedra natural' },
    { src: './assets/photos/06-quarto-1.webp', fallback: './assets/photos/06-quarto-1.jpg', caption: 'Quarto 1 — amplo e com iluminação natural' },
    { src: './assets/photos/07-quarto-2.webp', fallback: './assets/photos/07-quarto-2.jpg', caption: 'Quarto 2 — ventilado e com piso claro' },
    { src: './assets/photos/08-cozinha.webp', fallback: './assets/photos/08-cozinha.jpg', caption: 'Cozinha ampla revestida' },
    { src: './assets/photos/09-banheiro.webp', fallback: './assets/photos/09-banheiro.jpg', caption: 'Banheiro social' }
  ];

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbCounter = document.getElementById('lightboxCounter');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  const lbStage = document.getElementById('lightboxStage');
  const galleryCards = Array.from(document.querySelectorAll('#propertyGallery .gallery-card'));

  let activePhoto = 0;
  let lastTrigger = null;

  function renderLightbox(index) {
    activePhoto = (index + galleryPhotos.length) % galleryPhotos.length;
    const item = galleryPhotos[activePhoto];
    lbImg.src = item.src;
    lbImg.onerror = () => {
      if (lbImg.src.endsWith('.webp')) lbImg.src = item.fallback;
    };
    lbImg.alt = item.caption;
    lbCaption.textContent = item.caption;
    const num = String(activePhoto + 1).padStart(2, '0');
    const total = String(galleryPhotos.length).padStart(2, '0');
    lbCounter.textContent = `${num} / ${total}`;
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl || null;
    renderLightbox(index);
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!lightbox.classList.contains('is-open')) lightbox.hidden = true;
    }, 280);
    if (lastTrigger) lastTrigger.focus();
  }

  galleryCards.forEach((card) => {
    const idx = parseInt(card.dataset.index || '0', 10);
    card.addEventListener('click', () => openLightbox(idx, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx, card);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(activePhoto - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(activePhoto + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lbStage) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightbox(activePhoto - 1);
    else if (e.key === 'ArrowRight') renderLightbox(activePhoto + 1);
  });

  // Swipe horizontal no mobile dentro do Lightbox
  let touchStartX = 0;
  if (lbStage) {
    lbStage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lbStage.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        renderLightbox(diff > 0 ? activePhoto - 1 : activePhoto + 1);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     4. COMPARTILHAMENTO RÁPIDO (IDEAL PARA QUEM ESCANEIA O QR CODE)
     ------------------------------------------------------------------------ */
  const shareBtn = document.getElementById('shareBtn');
  const shareToast = document.getElementById('shareToast');

  function showToast(msg) {
    if (!shareToast) return;
    shareToast.textContent = msg;
    shareToast.classList.add('is-visible');
    setTimeout(() => shareToast.classList.remove('is-visible'), 2400);
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Casa à venda no São Lucas — Volta Redonda (RJ)',
        text: 'Imóvel em terreno de 350 m² (10 x 35 m), 100 m² construídos, 2 quartos. R$ 480.000.',
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (_) {
          // usuário cancelou compartilhamento nativo
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showToast('Link copiado para compartilhar');
          return;
        } catch (_) {}
      }
      showToast('Copie o endereço na barra do navegador');
    });
  }

  /* ------------------------------------------------------------------------
     5. REVELAÇÃO SUAVE AO ROLAR (SEMPRE GARANTE VISIBILIDADE EM QUALQUER TELA)
     ------------------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealVisibleNow() {
    const vh = window.innerHeight || 800;
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120 && rect.bottom > -120) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    // Primeiro marca tudo que já está visível antes de ativar o estado inicial
    revealVisibleNow();
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '100px 0px 100px 0px' }
    );
    reveals.forEach((el) => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });

    window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 50));
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
    // Segurança: garante que nada fique oculto mesmo após navegação direta
    setTimeout(revealVisibleNow, 300);
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
