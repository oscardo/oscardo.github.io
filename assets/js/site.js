(function () {
  'use strict';

  var DATA = window.OSCARDO_SITE;
  if (!DATA) return;

  var LANGS = ['es', 'en', 'pt'];
  var LANG_KEY = 'oscardo_new_lang';
  var currentLang = 'es';
  var currentFilter = 'all';
  var rotateTimer = null;
  var rotateIdx = 0;

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function getPath(obj, path) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i += 1) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) cur = cur[parts[i]];
      else return null;
    }
    return typeof cur === 'string' ? cur : null;
  }

  function resolveInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q && LANGS.indexOf(q) !== -1) return q;
    } catch (_) {}
    try {
      var s = window.localStorage.getItem(LANG_KEY);
      if (s && LANGS.indexOf(s) !== -1) return s;
    } catch (_) {}
    return 'es';
  }

  function createIconSvg(kind) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    var map = {
      web: ['M3 5h18v14H3z', 'M3 9h18', 'M7 13h4', 'M7 16h7'],
      backend: ['M4 6h16', 'M4 12h16', 'M4 18h16', 'M8 6v12'],
      ai: ['M12 3v3', 'M12 18v3', 'M3 12h3', 'M18 12h3', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
      desktop: ['M4 4h16v12H4z', 'M8 20h8', 'M12 16v4'],
      cloud: ['M17.5 19H9a5 5 0 1 1 .9-9.9 6 6 0 0 1 11.4 2.2A4 4 0 0 1 17.5 19z'],
      ceo: ['M3 3v18h18', 'M7 15l4-4 3 3 5-6']
    };
    (map[kind] || map.web).forEach(function (d) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  function updateStatic(loc) {
    document.documentElement.setAttribute('lang', loc.htmlLang);
    document.title = loc.pageTitle;
    var desc = qs('meta[name="description"]');
    if (desc) desc.setAttribute('content', loc.metaDescription);

    qsa('[data-i18n]').forEach(function (node) {
      var val = getPath(loc, node.getAttribute('data-i18n'));
      if (val !== null) node.textContent = val;
    });
    qsa('[data-i18n-placeholder]').forEach(function (node) {
      var val = getPath(loc, node.getAttribute('data-i18n-placeholder'));
      if (val !== null) node.setAttribute('placeholder', val);
    });
    qsa('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function startRotating(loc) {
    var box = qs('#rotating-skill');
    if (!box) return;
    if (rotateTimer) {
      window.clearInterval(rotateTimer);
      rotateTimer = null;
    }
    var list = loc.hero.rotating;
    rotateIdx = 0;
    box.textContent = list[0];
    var reduced = false;
    try {
      reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      reduced = false;
    }
    if (reduced) return;

    rotateTimer = window.setInterval(function () {
      rotateIdx = (rotateIdx + 1) % list.length;
      box.classList.add('is-fading');
      window.setTimeout(function () {
        box.textContent = list[rotateIdx];
        box.classList.remove('is-fading');
      }, 160);
    }, 3000);
  }

  function renderHeroCard(loc) {
    var list = qs('#hero-card-stats');
    if (!list) return;
    list.textContent = '';
    loc.hero.cardStats.forEach(function (row) {
      var li = el('li', 'hero-stat-row');
      li.appendChild(el('span', 'hero-stat-k', row.k));
      li.appendChild(el('strong', 'hero-stat-v', row.v));
      list.appendChild(li);
    });
  }

  function renderMetrics(loc) {
    var grid = qs('#metrics-grid');
    if (!grid) return;
    grid.textContent = '';
    loc.metrics.forEach(function (m) {
      var card = el('div', 'metric-card');
      card.appendChild(el('strong', 'metric-value', m.value));
      card.appendChild(el('span', 'metric-label', m.label));
      grid.appendChild(card);
    });
  }

  function renderServices(loc) {
    var grid = qs('#services-grid');
    if (grid) {
      grid.textContent = '';
      loc.services.items.forEach(function (srv) {
        var card = el('article', 'service-card');
        var head = el('div', 'service-head');
        var iconWrap = el('span', 'service-icon');
        iconWrap.appendChild(createIconSvg(srv.icon));
        head.appendChild(iconWrap);
        head.appendChild(el('span', 'service-code', srv.code));
        card.appendChild(head);
        card.appendChild(el('h3', 'service-title', srv.title));
        card.appendChild(el('p', 'service-desc', srv.desc));
        grid.appendChild(card);
      });
    }

    var models = qs('#engagement-grid');
    if (models) {
      models.textContent = '';
      loc.services.models.forEach(function (m, idx) {
        var box = el('article', idx === 0 ? 'model-card is-primary' : 'model-card');
        box.appendChild(el('span', 'model-tag', m.tag));
        box.appendChild(el('h3', 'model-title', m.title));
        box.appendChild(el('p', 'model-desc', m.desc));
        var ul = el('ul', 'model-list');
        m.bullets.forEach(function (b) {
          ul.appendChild(el('li', '', b));
        });
        box.appendChild(ul);
        models.appendChild(box);
      });
    }
  }

  function openProjectModal(item) {
    var dlg = qs('#project-dialog');
    if (!dlg) return;
    var tag = qs('#dlg-tag', dlg);
    var year = qs('#dlg-year', dlg);
    var title = qs('#dlg-title', dlg);
    var desc = qs('#dlg-desc', dlg);
    var impact = qs('#dlg-impact', dlg);
    var stack = qs('#dlg-stack', dlg);
    if (tag) tag.textContent = item.tag;
    if (year) year.textContent = item.year;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    if (impact) impact.textContent = item.impact;
    if (stack) {
      stack.textContent = '';
      item.stack.forEach(function (t) {
        stack.appendChild(el('span', 'stack-chip', t));
      });
    }
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', 'open');
  }

  function renderPortfolio(loc) {
    var filters = qs('#portfolio-filters');
    var grid = qs('#portfolio-grid');
    if (!filters || !grid) return;

    filters.textContent = '';
    ['all', 'nairusoft', 'freelance', 'ai'].forEach(function (key) {
      var btn = el('button', 'filter-btn', loc.portfolio.filters[key]);
      btn.setAttribute('type', 'button');
      var active = currentFilter === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.addEventListener('click', function () {
        currentFilter = key;
        renderPortfolio(DATA.locales[currentLang]);
      });
      filters.appendChild(btn);
    });

    grid.textContent = '';
    loc.portfolio.items
      .filter(function (p) { return currentFilter === 'all' || p.cat === currentFilter; })
      .forEach(function (item) {
        var card = el('article', 'portfolio-card');

        var banner = el('div', 'project-banner theme-' + item.theme);
        var dots = el('div', 'banner-dots');
        dots.appendChild(el('span'));
        dots.appendChild(el('span'));
        dots.appendChild(el('span'));
        banner.appendChild(dots);
        banner.appendChild(el('span', 'banner-label', item.previewLabel));
        card.appendChild(banner);

        var body = el('div', 'project-body');
        var top = el('div', 'portfolio-meta');
        top.appendChild(el('span', 'portfolio-tag', item.tag));
        top.appendChild(el('span', 'portfolio-year', item.year));
        body.appendChild(top);
        body.appendChild(el('h3', 'portfolio-title', item.title));
        body.appendChild(el('p', 'portfolio-desc', item.desc));
        body.appendChild(el('p', 'portfolio-impact', item.impact));

        var stackWrap = el('div', 'stack-row');
        item.stack.forEach(function (tech) {
          stackWrap.appendChild(el('span', 'stack-chip', tech));
        });
        body.appendChild(stackWrap);

        var btn = el('button', 'portfolio-btn', loc.portfolio.inspectBtn);
        btn.setAttribute('type', 'button');
        btn.addEventListener('click', function () { openProjectModal(item); });
        body.appendChild(btn);

        card.appendChild(body);
        grid.appendChild(card);
      });
  }

  function renderStack(loc) {
    var grid = qs('#stack-grid');
    if (!grid) return;
    grid.textContent = '';
    loc.stack.groups.forEach(function (grp) {
      var card = el('div', 'stack-card');
      card.appendChild(el('h3', 'stack-card-title', grp.title));
      var wrap = el('div', 'stack-row');
      grp.items.forEach(function (t) {
        wrap.appendChild(el('span', 'stack-chip', t));
      });
      card.appendChild(wrap);
      grid.appendChild(card);
    });
  }

  function renderCvButtons(loc) {
    var wrap = qs('#cv-buttons');
    if (!wrap) return;
    wrap.textContent = '';
    DATA.cvDownloads.forEach(function (item) {
      var a = el('a', 'cv-btn');
      a.setAttribute('href', item.href);
      if (item.download) {
        a.setAttribute('download', '');
      } else {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
      a.appendChild(el('span', '', getPath(loc, item.key) || item.tag));
      a.appendChild(el('small', '', item.tag));
      wrap.appendChild(a);
    });
  }

  function renderImpact(loc) {
    var grid = qs('#impact-grid');
    if (!grid) return;
    grid.textContent = '';
    loc.impact.cards.forEach(function (c) {
      var card = el('article', 'impact-card');
      var head = el('div', 'impact-head');
      head.appendChild(el('h3', 'impact-title', c.title));
      head.appendChild(el('span', 'impact-badge', c.badge));
      card.appendChild(head);
      card.appendChild(el('p', 'impact-text', c.text));
      grid.appendChild(card);
    });
  }

  function updateClockAndDays(loc) {
    var daysEl = qs('#career-days');
    if (daysEl) {
      var start = new Date(DATA.meta.careerStartIso).getTime();
      daysEl.textContent = String(Math.max(0, Math.floor((Date.now() - start) / 86400000)));
    }
    var clockEl = qs('#bogota-clock');
    if (clockEl) {
      try {
        var fmt = new Intl.DateTimeFormat(loc.htmlLang === 'pt' ? 'pt-BR' : loc.htmlLang, {
          timeZone: 'America/Bogota',
          hour: '2-digit',
          minute: '2-digit'
        });
        clockEl.textContent = fmt.format(new Date()) + ' (UTC-5)';
      } catch (_) {
        clockEl.textContent = 'UTC-5';
      }
    }
  }

  function copyEmail(feedbackTarget) {
    var loc = DATA.locales[currentLang];
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(DATA.meta.email).then(function () {
        if (feedbackTarget) feedbackTarget.textContent = loc.contact.copiedMsg;
      }).catch(function () {
        if (feedbackTarget) feedbackTarget.textContent = DATA.meta.email;
      });
    } else if (feedbackTarget) {
      feedbackTarget.textContent = DATA.meta.email;
    }
  }

  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'es';
    currentLang = lang;
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    var loc = DATA.locales[lang];
    updateStatic(loc);
    startRotating(loc);
    renderHeroCard(loc);
    renderMetrics(loc);
    renderServices(loc);
    renderPortfolio(loc);
    renderStack(loc);
    renderCvButtons(loc);
    renderImpact(loc);
    updateClockAndDays(loc);
  }

  function setupEvents() {
    qsa('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-btn'));
      });
    });

    var navBtn = qs('#nav-toggle');
    var navList = qs('#nav-menu');
    if (navBtn && navList) {
      navBtn.addEventListener('click', function () {
        var open = navBtn.getAttribute('aria-expanded') === 'true';
        navBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
        navList.classList.toggle('is-open', !open);
      });
      qsa('a', navList).forEach(function (a) {
        a.addEventListener('click', function () {
          navBtn.setAttribute('aria-expanded', 'false');
          navList.classList.remove('is-open');
        });
      });
    }

    var printBtn = qs('#print-btn');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    var scrollTop = qs('#scroll-top');
    if (scrollTop) scrollTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var dlg = qs('#project-dialog');
    var dlgClose = qs('#dlg-close');
    if (dlg && dlgClose) {
      dlgClose.addEventListener('click', function () {
        if (typeof dlg.close === 'function') dlg.close();
        else dlg.removeAttribute('open');
      });
    }

    var statusEl = qs('#contact-status');
    var heroCopyBtn = qs('#hero-copy-btn');
    if (heroCopyBtn) {
      heroCopyBtn.addEventListener('click', function () {
        copyEmail(qs('#hero-copy-status'));
      });
    }

    var copyBtn = qs('#copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyEmail(statusEl);
      });
    }

    var form = qs('#contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var loc = DATA.locales[currentLang];
        var name = (qs('#c-name', form) || {}).value || '';
        var email = (qs('#c-email', form) || {}).value || '';
        var phone = (qs('#c-phone', form) || {}).value || '';
        var msg = (qs('#c-msg', form) || {}).value || '';
        if (!name.trim() || email.indexOf('@') === -1 || !msg.trim()) {
          if (statusEl) statusEl.textContent = loc.contact.missingMsg;
          return;
        }
        var subject = '[OscardO · NairuSoft] Contacto de ' + name.trim();
        var body = 'Nombre: ' + name.trim() + '\nCorreo: ' + email.trim() + '\nTeléfono: ' + phone.trim() + '\n\n' + msg.trim();
        if (statusEl) statusEl.textContent = loc.contact.mailtoMsg;
        window.location.href = 'mailto:' + DATA.meta.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupEvents();
    applyLang(resolveInitialLang());
    window.setInterval(function () {
      updateClockAndDays(DATA.locales[currentLang]);
    }, 30000);
  });
})();
