/* ================================================================
   Solutec — interacciones de la web
   Navegación por secciones (una a la vez, sin scroll general)
   ================================================================ */
(function () {
  'use strict';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const enterApp = () => document.body.classList.add('app-mode');

  /* ---------- Deslizar hacia abajo para recargar ----------
     El modo app no genera scroll en el documento, así que el refresh nativo
     no se dispara. Reproducimos el gesto: tirar desde el tope y soltar. */
  (() => {
    const indicador = document.createElement('div');
    indicador.className = 'pull-refresh';
    indicador.setAttribute('role', 'status');
    indicador.setAttribute('aria-live', 'polite');
    indicador.textContent = 'Tirá para actualizar';
    document.body.appendChild(indicador);

    let startY = 0;
    let startX = 0;
    let pull = 0;
    let pulling = false;
    const LIMITE = 64;

    const enTope = () => {
      const activa = document.querySelector('main section.is-active');
      return !activa || activa.scrollTop <= 0;
    };

    const ocultar = () => {
      pull = 0;
      indicador.classList.remove('is-active', 'is-ready');
      indicador.style.setProperty('--pull', '0px');
    };

    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      pulling = false;
      pull = 0;
    }, { passive: true });

    document.addEventListener('touchmove', e => {
      if (e.touches.length !== 1 || !enTope()) return;

      const dy = e.touches[0].clientY - startY;
      const dx = e.touches[0].clientX - startX;
      if (dy <= 0 || Math.abs(dx) > Math.abs(dy)) return;

      pulling = true;
      e.preventDefault();
      pull = Math.min(Math.round(dy * 0.55), 96);
      indicador.classList.add('is-active');
      indicador.classList.toggle('is-ready', pull >= LIMITE);
      indicador.style.setProperty('--pull', `${pull}px`);
      indicador.textContent = pull >= LIMITE ? 'Suelta para actualizar' : 'Tirá para actualizar';
    }, { passive: false });

    const soltar = () => {
      if (!pulling) return;
      pulling = false;
      if (pull >= LIMITE) {
        indicador.classList.add('is-active');
        indicador.classList.remove('is-ready');
        indicador.style.setProperty('--pull', '90px');
        indicador.textContent = 'Actualizando…';
        const destino = new URL(window.location.href);
        destino.hash = 'inicio';
        destino.searchParams.delete('nointro');
        history.replaceState(null, '', destino.href);
        window.location.reload();
        return;
      }
      ocultar();
    };

    document.addEventListener('touchend', soltar, { passive: true });
    document.addEventListener('touchcancel', soltar, { passive: true });
  })();

  /* ---------- Intro (se reproduce en cada carga) ---------- */
  const intro = document.getElementById('intro');
  if (intro) {
    const skip = new URLSearchParams(window.location.search).has('nointro');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (skip || reduce) {
      intro.remove();
      enterApp();
    } else {
      document.body.classList.add('intro-active');
      window.requestAnimationFrame(() => intro.classList.add('is-playing'));

      window.setTimeout(() => {
        intro.classList.add('is-done');
        document.body.classList.remove('intro-active');
        enterApp();
        window.setTimeout(() => intro.remove(), 900);
      }, 2350);
    }
  } else {
    enterApp();
  }

  /* ---------- Menú móvil ---------- */
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  const closeMenu = () => {
    nav?.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Abrir menú');
  };

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => {
    if (nav?.classList.contains('is-open') && !header.contains(e.target)) closeMenu();
  });

  /* ---------- Navegación por secciones ---------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(nav?.querySelectorAll('a[href^="#"]') || []);

  const showSection = (id, updateUrl = true) => {
    const target = document.getElementById(id);
    if (!target || !target.matches('main section')) return false;

    sections.forEach(section => {
      const active = section === target;
      section.hidden = !active;
      section.classList.toggle('is-active', active);
      if (active) {
        section.scrollTop = 0;
        section.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });

    closeMenu();
    if (updateUrl && window.location.hash !== `#${id}`) {
      history.pushState(null, '', `#${id}`);
    }
    return true;
  };

  const sectionFromHash = () => {
    const id = window.location.hash.replace('#', '');
    return id && document.getElementById(id)?.matches('main section') ? id : 'inicio';
  };

  const initialSection = sectionFromHash();
  showSection(initialSection, false);
  if (window.location.hash !== `#${initialSection}`) {
    history.replaceState(null, '', `#${initialSection}`);
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = (link.getAttribute('href') || '').slice(1);
      if (!id || !document.getElementById(id)?.matches('main section')) return;
      e.preventDefault();
      showSection(id, true);
    });
  });

  window.addEventListener('popstate', () => showSection(sectionFromHash(), false));

  /* ---------- Proyectos ---------- */
  const grid = document.getElementById('projectsGrid');
  const filters = document.getElementById('projectFilters');

  if (grid && Array.isArray(window.SOLUTEC_PROJECTS)) {
    const esc = value => String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);

    const renderCards = list => {
      grid.innerHTML = list.map(project => `
        <article class="project-card" data-accent="${esc(project.accent || 'navy')}">
          <div class="project-card__cover">
            <span class="project-card__initials">${esc(project.initials || 'SL')}</span>
            ${project.image ? `<img src="${esc(project.image)}" alt="Vista del sistema ${esc(project.title)}" loading="lazy">` : ''}
            <span class="project-card__year">${esc(project.year || '')}</span>
          </div>
          <div class="project-card__body">
            <span class="project-card__cat">${esc(project.category)}</span>
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.description)}</p>
            <div class="project-card__tags">${(project.tags || []).map(tag => `<span>${esc(tag)}</span>`).join('')}</div>
            ${project.metric ? `<div class="project-card__metric">${esc(project.metric)}</div>` : ''}
          </div>
        </article>
      `).join('');
    };

    const categories = ['Todos', 'Sistemas de gestión', 'Software a medida', 'Desarrollo web'];
    if (filters) {
      filters.innerHTML = categories.map((cat, i) => `
        <button class="filter-btn${i === 0 ? ' is-active' : ''}" type="button" data-filter="${esc(cat)}">${esc(cat)}</button>
      `).join('');

      filters.addEventListener('click', e => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const value = btn.dataset.filter;
        renderCards(value === 'Todos'
          ? window.SOLUTEC_PROJECTS
          : window.SOLUTEC_PROJECTS.filter(p => p.category === value));
      });
    }

    renderCards(window.SOLUTEC_PROJECTS);
  }

  /* ---------- Formulario ---------- */
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  let toastTimer;

  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 4000);
  };

  form?.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const ok = field.checkValidity() && field.value.trim() !== '';
      field.classList.toggle('field-error', !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      showToast('Revisá los campos marcados.');
      return;
    }
    const valor = campo => form.elements[campo]?.value.trim() || '';
    const asunto = `Consulta Solutec — ${valor('nombre')}`;
    const cuerpo = [
      `Nombre: ${valor('nombre')}`,
      `Empresa: ${valor('empresa') || '-'}`,
      `Email: ${valor('email')}`,
      `Teléfono: ${valor('telefono') || '-'}`,
      '',
      'Consulta:',
      valor('mensaje')
    ].join('\n');
    window.location.href = `mailto:solutec.consultas@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    showToast('Se abrió tu correo con la consulta lista. Revisalo y enviá el mail.');
  });

  form?.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('field-error'));
  });

  /* ---------- Año ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
