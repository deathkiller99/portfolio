(function () {
  'use strict';

  // Every project, whatever its detail.type, renders as one full-width
  // ledger row on the same three-column grid:
  //   [tags + title]  [summary / deck cover / links]  [outcome figure]
  // so Worldline, ESSEC & GrowthX and Personal read as one index rather
  // than three different templates. The figure column is simply empty for
  // projects without a `metric`.

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function externalLink(className, href, text) {
    const a = el('a', className, text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  // The deck's own cover/positioning page (detail.cover, a small JPEG next
  // to the PDF) on a dark mat. Falls back to an inline iframe preview of
  // the PDF when no cover image exists. Decorative duplicate of the title
  // link, so it's hidden from assistive tech and the tab order.
  function renderCover(project) {
    const link = externalLink('project-thumb', project.detail.pdfUrl);
    link.setAttribute('aria-hidden', 'true');
    link.tabIndex = -1;

    if (project.detail.cover) {
      const img = el('img');
      img.src = project.detail.cover;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      link.appendChild(img);
    } else {
      const iframe = el('iframe');
      iframe.src = project.detail.pdfUrl + '#toolbar=0&navpanes=0';
      iframe.loading = 'lazy';
      iframe.tabIndex = -1;
      link.appendChild(iframe);
    }
    return link;
  }

  function renderLinks(project) {
    const links = el('div', 'project-links');
    const open = externalLink('project-link is-primary', project.detail.url,
      /github\.com/.test(project.detail.url) ? 'View on GitHub' : 'Open project');
    const arrow = el('span', 'project-link-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    open.appendChild(arrow);
    links.appendChild(open);

    // Download is a sibling link, never nested (<a> in <a> is invalid).
    if (project.detail.downloadUrl) {
      const download = el('a', 'project-link', project.detail.downloadLabel || 'Download file');
      download.href = project.detail.downloadUrl;
      download.download = '';
      download.rel = 'noopener';
      links.appendChild(download);
    }
    return links;
  }

  function renderRow(project) {
    const type = project.detail && project.detail.type;
    const row = el('article', 'project-row');

    const head = el('div', 'project-row-head');
    if (project.tags && project.tags.length) {
      head.appendChild(el('p', 'project-tags', project.tags.join(', ')));
    }
    const title = el('h4', 'project-title');
    const href = type === 'pdf' ? project.detail.pdfUrl : type === 'link' ? project.detail.url : null;
    if (href) {
      title.appendChild(externalLink('project-title-link', href, project.title));
    } else {
      title.textContent = project.title;
    }
    head.appendChild(title);
    if (type === 'pdf') head.appendChild(el('p', 'project-format', 'PDF deck'));
    row.appendChild(head);

    const body = el('div', 'project-row-body');
    const summary = project.blurb || (type === 'text' && project.detail.content);
    if (summary) body.appendChild(el('p', 'project-blurb', summary));
    if (type === 'pdf') body.appendChild(renderCover(project));
    if (type === 'link') body.appendChild(renderLinks(project));
    row.appendChild(body);

    const figure = el('div', 'project-figure');
    if (project.metric) {
      figure.appendChild(el('span', 'project-figure-value', project.metric));
      if (project.metricLabel) {
        figure.appendChild(el('span', 'project-figure-label', project.metricLabel));
      }
    }
    row.appendChild(figure);

    return row;
  }

  function renderCategory(name) {
    const panel = document.querySelector('[data-panel="' + name + '"]');
    if (!panel) return;
    const projects = (window.PROJECTS && window.PROJECTS[name]) || [];

    if (!projects.length) {
      panel.appendChild(el('p', 'category-empty', 'Some great work coming soon!'));
      return;
    }

    projects.forEach(function (project) {
      panel.appendChild(renderRow(project));
    });
  }

  function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    function currentTheme() {
      return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }

    // The switch's visual thumb position is pure CSS, keyed off the same
    // [data-theme] attribute (see styles.css) — this only keeps the
    // role="switch" aria-checked state in sync for assistive tech.
    function syncAria() {
      toggle.setAttribute('aria-checked', currentTheme() === 'dark' ? 'true' : 'false');
    }

    syncAria();

    toggle.addEventListener('click', function () {
      const next = currentTheme() === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncAria();
    });
  }

  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    const hero = document.getElementById('hero');
    if (!btn || !hero) return;

    // href="#hero" (kept as a no-JS fallback) lands short of the true page
    // top by .main's top padding — override it to go all the way to 0.
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        btn.classList.toggle('is-visible', !entry.isIntersecting);
      });
    }, { threshold: 0 });

    observer.observe(hero);
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (node) { node.classList.add('in-view'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(function (node) { observer.observe(node); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCategory('work');
    renderCategory('school');
    renderCategory('personal');
    initThemeToggle();
    initBackToTop();
    initScrollReveal();
  });
})();
