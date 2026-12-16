/* ============================================================
   个人作品集 · 渲染脚本
   读 data.js（window.PORTFOLIO）生成页面。模板本身不需要改。
   ============================================================ */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  if (!D) { console.error('data.js 未加载'); return; }

  // ---------- 小工具 ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function statItems(arr) {
    return arr.map(function (s) {
      return '<div class="stat">' +
        '<div class="stat-n">' + esc(s.n) + (s.unit ? '<span class="unit">' + esc(s.unit) + '</span>' : '') + '</div>' +
        '<div class="stat-l">' + esc(s.label) + '</div>' +
        '</div>';
    }).join('');
  }

  // ---------- blocks ----------
  function renderFigure(it) {
    var cap = it.caption || '';
    return '<figure class="fig' + (it.wide ? ' fig--wide' : '') + '">' +
      '<button type="button" class="fig-zoom" data-src="' + esc(it.src) + '" data-cap="' + esc(cap) + '"' +
      ' aria-label="放大查看：' + esc(it.alt || cap || '图片') + '">' +
      '<img src="' + esc(it.src) + '" alt="' + esc(it.alt || cap) + '">' +
      '</button>' +
      (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') +
      '</figure>';
  }

  function renderCard(c) {
    var bullets = (c.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
    var tags = (c.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    return '<article class="card">' +
      (c.tag ? '<p class="card-tag">' + esc(c.tag) + '</p>' : '') +
      '<h3 class="card-title">' + esc(c.title) + '</h3>' +
      (c.meta ? '<p class="card-meta">' + esc(c.meta) + '</p>' : '') +
      (bullets ? '<ul>' + bullets + '</ul>' : '') +
      (tags ? '<p class="card-tags">' + tags + '</p>' : '') +
      '</article>';
  }

  function renderBlock(b) {
    switch (b.type) {
      case 'stats':
        return '<div class="block block-stats">' + statItems(b.items) + '</div>';
      case 'cards':
        return '<div class="block cards cols-' + (b.cols || 2) + '">' + (b.items || []).map(renderCard).join('') + '</div>';
      case 'gallery':
        return '<div class="block gallery cols-' + (b.cols || 2) + (b.uniform ? ' gallery--uniform' : '') + '"' +
          (b.uniform ? ' style="--ar:' + esc(b.uniform) + '"' : '') + '>' +
          (b.items || []).map(renderFigure).join('') + '</div>';
      case 'subhead':
        return '<div class="block"><h3 class="subhead">' + esc(b.text) + '</h3></div>';
      case 'note':
        return '<div class="block"><p class="note">' + esc(b.text) + '</p></div>';
      default:
        console.warn('未知 block 类型', b.type);
        return '';
    }
  }

  // ---------- 封面 ----------
  function renderHero() {
    var h = D.hero;
    var host = document.getElementById('top');
    if (!host) return;
    host.setAttribute('aria-label', '封面');
    host.innerHTML =
      '<div class="wrap">' +
        '<p class="kicker">' + esc(h.kicker) + '</p>' +
        '<h1 class="hero-title">' + (h.headline || []).map(function (l) { return '<span class="hl">' + esc(l) + '</span>'; }).join('') + '</h1>' +
        '<p class="hero-lead">' + esc(h.lead) + '</p>' +
        '<p class="hero-meta">' +
          (h.meta || []).map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') +
          '<a href="mailto:' + esc(D.person.email) + '">' + esc(D.person.email) + '</a>' +
        '</p>' +
        '<ul class="toc" aria-label="目录">' +
          (h.toc || []).map(function (t) {
            return '<li><a href="#' + esc(t.id) + '">' +
              '<span class="toc-n">' + esc(t.num || '') + '</span>' +
              '<span class="toc-t">' + esc(t.label) + '</span></a></li>';
          }).join('') +
        '</ul>' +
      '</div>';
  }

  // ---------- 正文章节 ----------
  function renderSections() {
    var host = document.getElementById('sections');
    if (!host) return;
    host.innerHTML = D.sections.map(function (sec) {
      return '<section class="section" id="' + esc(sec.id) + '">' +
        '<div class="wrap">' +
          '<div class="section-head">' +
            '<div class="section-num" aria-hidden="true">' + esc(sec.num) + '</div>' +
            '<div>' +
              '<p class="kicker">' + esc(sec.kicker) + '</p>' +
              '<h2>' + esc(sec.title) + '</h2>' +
              '<p class="section-lead">' + esc(sec.lead) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="section-body">' + (sec.blocks || []).map(renderBlock).join('') + '</div>' +
        '</div>' +
      '</section>';
    }).join('');
  }

  // ---------- 个人简介 ----------
  function renderAbout() {
    var a = D.about;
    var host = document.getElementById('sections');
    if (!host || !a) return;

    var edu = (a.education || []).map(function (e) {
      return '<div class="edu">' +
        '<div class="edu-school">' + esc(e.school) + '</div>' +
        '<div class="edu-deg">' + esc(e.degree) + '</div>' +
        '<div class="edu-meta">' + esc(e.time) + (e.extra ? ' · ' + esc(e.extra) : '') + '</div>' +
        '</div>';
    }).join('');

    var exp = (a.experience || []).map(function (e) {
      return '<div class="exp">' +
        '<div class="exp-org">' + esc(e.org) + '</div>' +
        '<div class="exp-time">' + esc(e.time) + '</div>' +
        '<div class="exp-role">' + esc(e.role) + '</div>' +
        '</div>';
    }).join('');

    var skills = (a.skills || []).map(function (s) {
      return '<div class="skill"><div class="skill-k">' + esc(s.k) + '</div><div class="skill-v">' + esc(s.v) + '</div></div>';
    }).join('');

    var awards = (a.awards || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');

    var contact = (a.contact || []).map(function (c) {
      var v = c.href ? '<a href="' + esc(c.href) + '"' + (c.href.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + esc(c.v) + '</a>' : esc(c.v);
      return '<span><span class="label">' + esc(c.k) + '</span>' + v + '</span>';
    }).join('');

    host.insertAdjacentHTML('beforeend',
      '<section class="section" id="about">' +
        '<div class="wrap">' +
          '<div class="section-head">' +
            '<div class="section-num" aria-hidden="true">05</div>' +
            '<div>' +
              '<p class="kicker">' + esc(a.kicker) + '</p>' +
              '<h2>' + esc(a.title) + '</h2>' +
              '<p class="section-lead">' + esc(a.text) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="section-body">' +
            '<div class="about">' +
              '<div class="about-col">' +
                '<h3>教育</h3>' + edu +
                '<h3 style="margin-top:30px">经历</h3>' + exp +
              '</div>' +
              '<div class="about-col">' +
                '<h3>技能</h3>' + skills +
                '<h3 style="margin-top:30px">荣誉</h3><ul class="awards">' + awards + '</ul>' +
              '</div>' +
            '</div>' +
            '<div class="contact">' + contact + '</div>' +
          '</div>' +
        '</div>' +
      '</section>');
  }

  // ---------- 导航 + scrollspy ----------
  function renderNav() {
    var host = document.getElementById('navLinks');
    if (!host) return;
    host.innerHTML = (D.nav || []).map(function (it) {
      return '<a href="#' + esc(it.id) + '" data-id="' + esc(it.id) + '">' + esc(it.label) + '</a>';
    }).join('');

    if (!('IntersectionObserver' in window)) return;
    var links = Array.prototype.slice.call(host.querySelectorAll('a'));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('data-id')] = a; });
    var targets = (D.nav || []).map(function (it) { return document.getElementById(it.id); }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.remove('active'); });
        var a = byId[e.target.id];
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
    if (links[0]) links[0].classList.add('active');
  }

  // ---------- 页脚 / meta ----------
  function renderFoot() {
    var foot = document.getElementById('siteFoot');
    if (foot) foot.innerHTML = '<div class="wrap"><p>' + esc(D.footer || '') + '</p></div>';
    if (D.meta) {
      if (D.meta.title) document.title = D.meta.title;
      var m = document.querySelector('meta[name="description"]');
      if (m && D.meta.description) m.setAttribute('content', D.meta.description);
    }
  }

  // ---------- 图片放大 ----------
  function initLightbox() {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', '查看大图');
    lb.innerHTML = '<button type="button" class="lb-close" aria-label="关闭">×</button>' +
      '<figure class="lb-fig"><img alt=""><figcaption class="lb-cap"></figcaption></figure>';
    document.body.appendChild(lb);

    var img = lb.querySelector('img');
    var cap = lb.querySelector('.lb-cap');
    var closeBtn = lb.querySelector('.lb-close');
    var last = null;

    function open(btn) {
      img.src = btn.getAttribute('data-src');
      img.alt = btn.getAttribute('aria-label') || '';
      cap.textContent = btn.getAttribute('data-cap') || '';
      lb.classList.add('open');
      document.body.classList.add('lb-open');
      last = btn;
      closeBtn.focus();
    }
    function close() {
      lb.classList.remove('open');
      document.body.classList.remove('lb-open');
      if (last) last.focus();
    }

    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.fig-zoom') : null;
      if (btn) { open(btn); return; }
      if (e.target === lb) close();
    });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('open')) close();
    });
  }

  // ---------- 启动 ----------
  renderHero();
  renderSections();
  renderAbout();
  renderFoot();
  renderNav();
  initLightbox();

  // 首屏渲染完成后再按 hash 定位（location.hash 早于 render 时目标还不存在）
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
