/* =====================================================================
   IT Portfolio — app.js
   Router + transitions · Boot HUD · Cursor · Preview · Palette · GitHub
   Không phụ thuộc thư viện ngoài.
   ===================================================================== */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduce = mqReduce.matches;
  var EASE_IO = 'cubic-bezier(.76,0,.24,1)';
  var EASE_OUT = 'cubic-bezier(.16,1,.3,1)';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------
     State & i18n
     ------------------------------------------------------------------ */
  var state = {
    lang: store('pf-lang') || D.defaultLang || ((navigator.language || 'vi').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en'),
    route: null,
    busy: false,
    queued: false,
    push: false,
    scrollMemo: {},
    booting: html.classList.contains('is-booting'),
    filter: 'all'
  };
  if (state.lang !== 'vi' && state.lang !== 'en') state.lang = 'vi';

  var UI = {
    vi: {
      nav: { home: 'Trang chủ', work: 'Dự án', about: 'Giới thiệu', stack: 'Stack', cv: 'CV', contact: 'Liên hệ' },
      skip: 'Bỏ qua tới nội dung',
      hero: { kicker: 'Portfolio — 2026', viewWork: 'Xem dự án', cv: 'Tải CV', viewCv: 'Xem CV', role: 'Vai trò', loc: 'Nơi ở', stack: 'Stack', status: 'Trạng thái' },
      work: { selected: 'Dự án tiêu biểu', all: 'Tất cả dự án', title: 'Dự án', filterAll: 'Tất cả', idx: '#', project: 'Dự án', stack: 'Công nghệ', year: 'Năm', empty: 'Chưa có dự án trong nhóm này.' },
      types: { web: 'Web', backend: 'Backend', devops: 'DevOps', ai: 'AI / ML', mobile: 'Mobile' },
      teaser: { label: 'Về tôi', more: 'Đọc thêm', exp: 'năm kinh nghiệm', projects: 'dự án đã ra mắt' },
      kase: { back: 'Tất cả dự án', role: 'Vai trò', year: 'Năm', duration: 'Thời gian', stack: 'Công nghệ', problem: 'Vấn đề', solution: 'Đã làm', results: 'Con số', shots: 'Ảnh chụp', learned: 'Bài học', live: 'Xem trực tiếp', code: 'Mã nguồn', next: 'Dự án tiếp theo', of: '/' },
      about: { title: 'Giới thiệu', exp: 'Kinh nghiệm', edu: 'Học vấn', certs: 'Chứng chỉ', certView: 'Xem chứng chỉ', certId: 'Mã', skills: 'Kỹ năng', primary: 'Thành thạo', secondary: 'Sử dụng tốt', learning: 'đang học' },
      stack: { title: 'Stack', gh: 'GitHub', live: 'Đồng bộ trực tiếp', sample: 'Dữ liệu lưu sẵn', loading: 'Đang tải…', repos: 'Repo công khai', stars: 'Tổng số sao', followers: 'Người theo dõi', since: 'Năm bắt đầu trên GitHub', langs: 'Ngôn ngữ', recent: 'Cập nhật gần đây', profile: 'Xem hồ sơ GitHub', uses: 'Công cụ hằng ngày', langShare: 'Tỉ lệ ngôn ngữ' },
      contact: { title: 'Liên hệ', lead: 'Cách nhanh nhất để liên hệ với tôi là email. Bạn cũng có thể nhắn qua LinkedIn hoặc Facebook.', copy: 'Nhấn để sao chép', mail: 'Mở ứng dụng email', local: 'Giờ của tôi', copied: 'Đã sao chép email', cvRow: 'CV', cvHandle: 'Tải bản PDF mới nhất', cvPage: 'Xem CV một trang, có thể in ra PDF' },
      cv: { print: 'In / Lưu PDF', hint: 'CV một trang, lấy từ cùng dữ liệu với trang web. Bấm nút để in hoặc chọn "Lưu thành PDF".', summary: 'Tóm tắt', exp: 'Kinh nghiệm', projects: 'Dự án', skills: 'Kỹ năng', edu: 'Học vấn', learning: 'đang học' },
      footer: { cta: 'Liên hệ', built: 'Viết tay bằng HTML · CSS · JS — 0 framework', top: 'Lên đầu trang' },
      palette: { ph: 'Gõ lệnh hoặc tìm kiếm…', go: 'Đi tới', project: 'Dự án', copyEmail: 'Sao chép email', openGh: 'Mở GitHub', openLi: 'Mở LinkedIn', cv: 'Tải CV', theme: 'Đổi giao diện sáng / tối', lang: 'Switch to English', empty: 'Không tìm thấy lệnh', action: 'Lệnh', link: 'Liên kết' },
      cursor: { view: 'Xem', open: 'Mở', copy: 'Sao chép', next: 'Tiếp', drag: 'Kéo' },
      notfound: { title: 'Không tìm thấy trang', back: 'Về trang chủ' },
      boot: ['Khởi tạo hệ thống', '{y}+ năm kinh nghiệm', '{n} dự án đã ra mắt', '{c}', 'Sẵn sàng'],
      menu: 'Menu', theme: 'Đổi giao diện sáng/tối', langBtn: 'Đổi ngôn ngữ', paletteBtn: 'Mở bảng lệnh', home: 'Trang chủ'
    },
    en: {
      nav: { home: 'Home', work: 'Work', about: 'About', stack: 'Stack', cv: 'CV', contact: 'Contact' },
      skip: 'Skip to content',
      hero: { kicker: 'Portfolio — 2026', viewWork: 'View work', cv: 'Download CV', viewCv: 'View CV', role: 'Role', loc: 'Based in', stack: 'Stack', status: 'Status' },
      work: { selected: 'Selected work', all: 'All projects', title: 'Work', filterAll: 'All', idx: '#', project: 'Project', stack: 'Stack', year: 'Year', empty: 'No projects in this group yet.' },
      types: { web: 'Web', backend: 'Backend', devops: 'DevOps', ai: 'AI / ML', mobile: 'Mobile' },
      teaser: { label: 'About', more: 'Read more', exp: 'years of experience', projects: 'projects shipped' },
      kase: { back: 'All projects', role: 'Role', year: 'Year', duration: 'Duration', stack: 'Stack', problem: 'Problem', solution: 'What was built', results: 'Numbers', shots: 'Screenshots', learned: 'Lesson', live: 'Live site', code: 'Source code', next: 'Next project', of: '/' },
      about: { title: 'About', exp: 'Experience', edu: 'Education', certs: 'Certifications', certView: 'View credential', certId: 'ID', skills: 'Skills', primary: 'Primary', secondary: 'Secondary', learning: 'learning' },
      stack: { title: 'Stack', gh: 'GitHub', live: 'Live sync', sample: 'Saved snapshot', loading: 'Loading…', repos: 'Public repos', stars: 'Total stars', followers: 'Followers', since: 'On GitHub since', langs: 'Languages', recent: 'Recently updated', profile: 'View GitHub profile', uses: 'Daily tools', langShare: 'Language share' },
      contact: { title: 'Contact', lead: 'Email is the fastest way to reach me. LinkedIn or Facebook work too.', copy: 'Click to copy', mail: 'Open mail app', local: 'My local time', copied: 'Email copied', cvRow: 'CV', cvHandle: 'Download the latest PDF', cvPage: 'One-page CV, printable to PDF' },
      cv: { print: 'Print / Save PDF', hint: 'A one-page CV built from the same data as this site. Use the button to print or choose "Save as PDF".', summary: 'Summary', exp: 'Experience', projects: 'Projects', skills: 'Skills', edu: 'Education', learning: 'learning' },
      footer: { cta: 'Get in touch', built: 'Hand-written HTML · CSS · JS — 0 frameworks', top: 'Back to top' },
      palette: { ph: 'Type a command or search…', go: 'Go to', project: 'Project', copyEmail: 'Copy email', openGh: 'Open GitHub', openLi: 'Open LinkedIn', cv: 'Download CV', theme: 'Toggle light / dark', lang: 'Chuyển sang Tiếng Việt', empty: 'No matching command', action: 'Action', link: 'Link' },
      cursor: { view: 'View', open: 'Open', copy: 'Copy', next: 'Next', drag: 'Drag' },
      notfound: { title: 'Page not found', back: 'Back home' },
      boot: ['Initialising system', '{y}+ years of experience', '{n} projects shipped', '{c}', 'Ready'],
      menu: 'Menu', theme: 'Toggle light/dark theme', langBtn: 'Change language', paletteBtn: 'Open command palette', home: 'Home'
    }
  };
  function u(path) {
    var o = UI[state.lang];
    path.split('.').forEach(function (k) { o = o == null ? o : o[k]; });
    return o == null ? path : o;
  }
  function t(v) { return v && typeof v === 'object' && !Array.isArray(v) ? (v[state.lang] != null ? v[state.lang] : v.vi) : v; }

  var P = D.profile;
  var socials = (D.socials || []).filter(function (s) { return s.url; });
  function social(id) { for (var i = 0; i < socials.length; i++) if (socials[i].id === id) return socials[i]; return null; }
  function handleOf(url) { try { url = decodeURIComponent(url); } catch (e) {} return url.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  function isExternal(url) { return /^https?:/.test(url); }

  /* ------------------------------------------------------------------
     Procedural project covers (SVG) — thay bằng ảnh thật qua field `cover`
     ------------------------------------------------------------------ */
  function seeded(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  var coverCache = {};
  // Bìa chữ đơn giản khi dự án chưa có ảnh chụp thật (không vẽ giao diện giả)
  function cover(p) {
    if (p.cover) return p.cover;
    if (coverCache[p.slug]) return coverCache[p.slug];
    var hue = p.hue || 150, W = 1600, H = 900;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '">' +
      '<rect width="' + W + '" height="' + H + '" fill="hsl(' + hue + ' 22% 9%)"/>' +
      '<rect x="0" y="' + (H - 14) + '" width="' + W + '" height="14" fill="hsl(' + hue + ' 70% 60%)"/>' +
      '<text x="220" y="250" fill="hsl(' + hue + ' 70% 70%)" font-family="monospace" font-size="30" letter-spacing="2">' + esc(String(p.type).toUpperCase()) + ' · ' + p.year + '</text>' +
      '<text x="212" y="' + (H / 2 + 60) + '" fill="#f2f2f0" font-family="Inter Tight, Arial, sans-serif" font-weight="600" font-size="' + (p.title.length > 14 ? 110 : 150) + '" letter-spacing="-4">' + esc(p.title) + '</text>' +
      '<text x="220" y="' + (H - 220) + '" fill="rgba(255,255,255,.6)" font-family="monospace" font-size="30">' + esc(p.stack.slice(0, 4).join('  ·  ')) + '</text>' +
      '</svg>';
    return (coverCache[p.slug] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s));
  }

  /* ------------------------------------------------------------------
     Templates
     ------------------------------------------------------------------ */
  function lines(arr, baseDelay, step) {
    return arr.map(function (txt, i) {
      return '<span class="line"><span style="--d:' + ((baseDelay || 0) + i * (step || 80)) + 'ms">' + txt + '</span></span>';
    }).join(' '); // khoảng trắng giữa các dòng để trình đọc màn hình không dính chữ
  }
  function splitName(name) {
    var w = name.split(/\s+/);
    if (w.length < 2) return [name];
    var cut = Math.ceil(w.length / 2) - (w.length === 3 ? 1 : 0);
    return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')];
  }
  function arrow(dir) { return '<span class="arr' + (dir === 'down' ? ' arr--down' : '') + '" aria-hidden="true">' + (dir === 'down' ? '↓' : '↗') + '</span>'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function workRow(p, i) {
    return '<a class="work-row" href="#/work/' + esc(p.slug) + '" data-slug="' + esc(p.slug) + '" data-type="' + esc(p.type) + '" data-cursor="view" style="--d:' + (i * 60) + 'ms">' +
      '<div class="work-row__in">' +
      '<span class="work-row__idx">' + pad2(i + 1) + '</span>' +
      '<span class="work-row__title">' + esc(p.title) + '<small>' + esc(t(p.summary)) + '</small></span>' +
      '<span class="work-row__stack">' + esc(p.stack.slice(0, 3).join(' · ')) + '</span>' +
      '<span class="work-row__year"><span>' + p.year + '</span><span class="work-row__arr" aria-hidden="true">→</span></span>' +
      '<div class="work-row__thumb"><img src="' + cover(p) + '" alt="" loading="lazy" decoding="async"></div>' +
      '</div></a>';
  }
  function workList(list) {
    return '<div class="work-list" data-reveal="fade">' +
      '<div class="label-row label"><span>' + u('work.idx') + '</span><span>' + u('work.project') + '</span><span>' + u('work.stack') + '</span><span>' + u('work.year') + '</span></div>' +
      list.map(workRow).join('') + '</div>';
  }

  function footer() {
    var onContact = state.route && state.route.name === 'contact';
    var href = onContact ? 'mailto:' + esc(P.email) : '#/contact';
    var word = esc(u('footer.cta'));
    var items = ''; for (var i = 0; i < 6; i++) items += '<span>' + word + '</span>';
    return '<footer class="footer">' +
      '<a class="footer__cta" href="' + href + '" data-cursor="open" aria-label="' + word + '"><div class="marquee" data-marquee aria-hidden="true">' + items + '</div></a>' +
      '<div class="footer__bottom grid container mono mute">' +
      '<span>© ' + new Date().getFullYear() + ' ' + esc(P.name) + '</span>' +
      '<span>' + esc(u('footer.built')) + '</span>' +
      '<span class="footer__socials">' + socials.map(function (s) { return '<a class="link-u" href="' + esc(s.url) + '"' + (isExternal(s.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(s.label) + '</a>'; }).join('') + '</span>' +
      '<span><button type="button" class="link-u mono" data-top>' + esc(u('footer.top')) + ' ↑</button></span>' +
      '</div></footer>';
  }

  function viewHome() {
    var nm = P.nameLines && P.nameLines.length ? P.nameLines : splitName(P.name);
    var nmMax = Math.max.apply(null, nm.map(function (l) { return l.length; }));
    var featured = D.projects.slice(0, 4);
    var years = P.yearsExperience || 0;
    return '' +
      '<section class="hero container" data-reveal-lines>' +
      '<div class="hero__top grid">' +
      '<div class="hero__kicker label" data-reveal style="--d:300ms"><span data-scramble>' + esc(u('hero.kicker')) + '</span></div>' +
      '<dl class="meta" data-reveal style="--d:450ms">' +
      '<dt>' + esc(u('hero.role')) + '</dt><dd class="meta__role">' + esc(t(P.role)) + '</dd>' +
      '<dt>' + esc(u('hero.loc')) + '</dt><dd>' + esc(t(P.location)) + ' · ' + esc(P.tzLabel) + '</dd>' +
      '<dt>' + esc(u('hero.stack')) + '</dt><dd>' + esc(P.stackShort) + '</dd>' +
      '<dt>' + esc(u('hero.status')) + '</dt><dd>' + (P.available ? '<span class="acc">●</span> ' : '') + esc(t(P.availability)) + '</dd>' +
      '</dl></div>' +
      '<div class="hero__main">' +
      '<h1 class="hero__name" tabindex="-1" style="--fit-d:' + Math.min(1, 12 / nmMax).toFixed(3) + ';--fit-m:' + Math.min(1, 7 / nmMax).toFixed(3) + '">' + lines(nm.map(esc), 0, 90) + '</h1>' +
      '<div class="hero__bottom grid">' +
      '<p class="hero__headline" data-reveal style="--d:350ms">' + esc(t(P.headline)) + '</p>' +
      '<div class="hero__cta" data-reveal style="--d:550ms">' +
      '<button type="button" class="btn btn--acc" data-scroll="#selected" data-magnetic>' + esc(u('hero.viewWork')) + ' ' + arrow('down') + '</button>' +
      (P.cv ? '<a class="btn" href="' + esc(P.cv) + '" download data-magnetic>' + esc(u('hero.cv')) + ' ' + arrow('down') + '</a>' : '<a class="btn" href="#/cv" data-magnetic>' + esc(u('hero.viewCv')) + ' →</a>') +
      '</div></div></div></section>' +

      '<section class="section container" id="selected">' +
      '<div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('work.selected'))]) + '</h2>' +
      '<a class="label link-u" href="#/work" data-reveal>' + esc(u('work.all')) + ' (' + pad2(D.projects.length) + ') →</a></div>' +
      workList(featured) + '</section>' +

      '<section class="section container">' +
      '<div class="label" data-reveal style="margin-bottom:28px"><b>' + esc(u('teaser.label')) + '</b></div>' +
      '<div class="teaser grid">' +
      '<div class="teaser__text"><p class="statement" data-reveal-lines>' + lines(wrapWords(t(P.statement), 3).map(esc)) + '</p></div>' +
      '<div class="teaser__side" data-reveal style="--d:200ms">' +
      '<div class="results" style="grid-template-columns:1fr 1fr">' +
      (D.stats && D.stats.length ? D.stats : [{ value: (years || 1) + '+', label: u('teaser.exp') }, { value: String(D.projects.length), label: u('teaser.projects') }]).map(function (s) {
        return '<div class="result"><div class="result__v" data-count-text="' + esc(s.value) + '">' + esc(s.value) + '</div><div class="result__l label">' + esc(t(s.label)) + '</div></div>';
      }).join('') +
      '</div>' +
      '<a class="btn" href="#/about" style="align-self:flex-start">' + esc(u('teaser.more')) + ' →</a>' +
      '</div></div></section>' + footer();
  }
  // Chia câu thành n dòng cân bằng cho hiệu ứng line-reveal
  function wrapWords(str, n) {
    var w = String(str).split(/\s+/), out = [], per = Math.ceil(w.length / n);
    for (var i = 0; i < w.length; i += per) out.push(w.slice(i, i + per).join(' '));
    return out;
  }

  function viewWork() {
    var types = [];
    D.projects.forEach(function (p) { if (types.indexOf(p.type) < 0) types.push(p.type); });
    var f = state.filter;
    if (f !== 'all' && types.indexOf(f) < 0) f = state.filter = 'all';
    function count(tp) { return D.projects.filter(function (p) { return tp === 'all' || p.type === tp; }).length; }
    return '<section class="page-head container">' +
      '<div class="label" data-reveal><b>' + pad2(D.projects.length) + '</b> ' + esc(u('work.title')) + '</div>' +
      '<h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines([esc(u('work.title'))]) + '</h1></section>' +
      '<section class="container" style="padding-bottom:40px">' +
      '<div class="s-head"><div class="filters" role="group" aria-label="Filter" data-reveal>' +
      ['all'].concat(types).map(function (tp) {
        return '<button type="button" class="filter" data-filter="' + tp + '" aria-pressed="' + (f === tp) + '">' + esc(tp === 'all' ? u('work.filterAll') : (u('types.' + tp))) + '<sup>' + count(tp) + '</sup></button>';
      }).join('') + '</div></div>' +
      workList(D.projects) + '<p class="label work-empty" hidden style="padding:24px 0">' + esc(u('work.empty')) + '</p></section>' + footer();
  }

  function viewCase(slug) {
    var idx = -1;
    D.projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    if (idx < 0) return viewNotFound();
    var p = D.projects[idx], next = D.projects[(idx + 1) % D.projects.length];
    var links = '';
    if (p.live) links += '<a class="btn btn--acc" href="' + esc(p.live) + '" target="_blank" rel="noopener" data-magnetic>' + esc(u('kase.live')) + ' ' + arrow() + '</a>';
    if (p.code) links += '<a class="btn" href="' + esc(p.code) + '" target="_blank" rel="noopener" data-magnetic>' + esc(p.codeLabel ? t(p.codeLabel) : u('kase.code')) + ' ' + arrow() + '</a>';
    var trackItems = ''; for (var i = 0; i < 4; i++) trackItems += '<span>' + esc(next.title) + ' →</span>';
    function block(label, body, n) {
      return '<div class="case-block grid"><div class="case-block__label label" data-reveal><b>' + pad2(n) + '</b> ' + esc(label) + '</div>' +
        '<div class="case-block__body" data-reveal style="--d:100ms">' + body + '</div></div>';
    }
    var results = '<div class="results">' + (p.results || []).map(function (r, i) {
      return '<div class="result" data-reveal style="--d:' + (i * 100) + 'ms"><div class="result__v" data-count-text="' + esc(r.value) + '">' + esc(r.value) + '</div><div class="result__l label">' + esc(t(r.label)) + '</div></div>';
    }).join('') + '</div>';
    var sol = Array.isArray(p.solution)
      ? '<ul class="case-list">' + p.solution.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>'
      : '<p>' + esc(t(p.solution)) + '</p>';
    var parts = [];
    if (p.problem) parts.push([u('kase.problem'), '<p>' + esc(t(p.problem)) + '</p>']);
    parts.push([p.solutionLabel ? t(p.solutionLabel) : u('kase.solution'), sol]);
    if (p.gallery && p.gallery.length) parts.push([u('kase.shots'), p.gallery.map(function (g) {
      return '<figure class="shot"><img src="' + esc(g.src) + '" alt="' + esc(t(g.cap)) + '" loading="lazy" decoding="async"><figcaption class="label">' + esc(t(g.cap)) + '</figcaption></figure>';
    }).join('')]);
    parts.push([u('kase.stack'), '<div class="chips">' + p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>']);
    if (p.results && p.results.length) parts.push([u('kase.results'), results]);
    if (p.learned) parts.push([u('kase.learned'), '<p>' + esc(t(p.learned)) + '</p>']);
    var blocks = parts.map(function (b, i) { return block(b[0], b[1], i + 1); });
    return '<article>' +
      '<section class="case-hero container">' +
      '<div class="case-nav label" data-reveal><a class="link-u" href="#/work">← ' + esc(u('kase.back')) + '</a><span>' + pad2(idx + 1) + ' ' + u('kase.of') + ' ' + pad2(D.projects.length) + '</span></div>' +
      '<h1 class="case-title" tabindex="-1" data-reveal-lines>' + lines(wrapWords(p.title, p.title.length > 16 ? 2 : 1).map(esc)) + '</h1>' +
      '<p class="case-summary" data-reveal style="--d:200ms">' + esc(t(p.summary)) + '</p>' +
      '<dl class="case-meta grid" data-reveal style="--d:300ms">' +
      '<div><dt>' + esc(u('kase.role')) + '</dt><dd>' + esc(t(p.role)) + '</dd></div>' +
      '<div><dt>' + esc(u('kase.year')) + '</dt><dd>' + p.year + '</dd></div>' +
      '<div><dt>' + esc(u('kase.duration')) + '</dt><dd>' + esc(t(p.duration)) + '</dd></div>' +
      '<div><dt>' + esc(u('types.' + p.type)) + '</dt><dd>' + esc(p.stack.slice(0, 2).join(' · ')) + '</dd></div>' +
      '</dl>' +
      (links ? '<div class="case-links" data-reveal style="--d:400ms">' + links + '</div>' : '') +
      '<figure class="cover" data-reveal="fade" style="--d:200ms"><img src="' + cover(p) + '" alt="' + esc(p.title) + '" data-parallax decoding="async"></figure>' +
      '</section>' +
      '<section class="container">' +
      blocks.join('') +
      '</section>' +
      '<a class="next" href="#/work/' + esc(next.slug) + '" data-cursor="next">' +
      '<div class="next__label label container"><b>' + esc(u('kase.next')) + '</b> ' + pad2(((idx + 1) % D.projects.length) + 1) + '</div>' +
      '<div class="next__title" aria-hidden="true"><div class="next__track">' + trackItems + '</div><div class="next__track">' + trackItems + '</div></div>' +
      '<span class="sr-only">' + esc(next.title) + '</span></a>' +
      '</article>' + footer();
  }

  function viewAbout() {
    var lvl = { primary: 3, secondary: 2, learning: 1 };
    function dots(n) { return '<span class="lvl" aria-hidden="true"><i class="' + (n >= 1 ? 'on' : '') + '"></i><i class="' + (n >= 2 ? 'on' : '') + '"></i><i class="' + (n >= 3 ? 'on' : '') + '"></i></span>'; }
    function tl(rows) {
      return rows.map(function (e, i) {
        var bullets = (e.bullets || []).map(function (b) { return '<li><b>' + esc(t(b.k)) + ':</b> ' + esc(t(b.v)) + '</li>'; }).join('');
        return '<div class="tl-row" data-reveal style="--d:' + (i * 80) + 'ms"><span class="tl-row__period">' + esc(t(e.period)) + '</span><span class="tl-row__title">' + esc(t(e.title)) + '</span><span class="tl-row__org">' + esc(t(e.org)) + '</span><span class="tl-row__note">' + esc(t(e.note) || '') + '</span>' +
          (bullets ? '<ul class="tl-row__bullets">' + bullets + '</ul>' : '') + '</div>';
      }).join('');
    }
    var certs = (D.certifications || []).filter(function (c) { return c && c.title; });
    function certRows(list) {
      return list.map(function (c, i) {
        var meta = [];
        if (c.id) meta.push(esc(u('about.certId')) + ': ' + esc(c.id));
        if (c.url) meta.push('<a class="link-u" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(u('about.certView')) + ' ↗</a>');
        return '<div class="tl-row cert-row" data-reveal style="--d:' + (i * 80) + 'ms"><span class="tl-row__period">' + esc(t(c.date) || String(c.year || '')) + '</span>' +
          '<span class="tl-row__title">' + esc(t(c.title)) + '</span><span class="tl-row__org">' + esc(t(c.issuer) || '') + '</span>' +
          '<span class="tl-row__note">' + meta.join(' · ') + '</span>' +
          (c.items && c.items.length ? '<ul class="cert-items">' + c.items.map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('');
    }
    return '<section class="page-head container">' +
      '<div class="label" data-reveal><b>' + esc(P.name) + '</b> · ' + esc(t(P.role)) + '</div>' +
      '<h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines([esc(u('about.title'))]) + '</h1></section>' +
      '<section class="container"><div class="about-intro grid">' +
      '<div class="about-intro__statement"><p class="statement" data-reveal-lines>' + lines(wrapWords(t(P.statement), 3).map(esc)) + '</p></div>' +
      '<div class="about-intro__bio" data-reveal style="--d:200ms"><p>' + esc(t(P.bio)) + '</p>' +
      (P.cv ? '<a class="btn" href="' + esc(P.cv) + '" download data-magnetic>' + esc(u('hero.cv')) + ' ' + arrow('down') + '</a>' : '') + '</div>' +
      '</div></section>' +
      '<section class="section container"><div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('about.exp'))]) + '</h2><span class="label" data-reveal>' + pad2((D.experience || []).length) + '</span></div>' +
      tl(D.experience || []) + '<div class="rule" data-reveal="rule"></div></section>' +
      '<section class="section--tight container"><div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('about.skills'))]) + '</h2>' +
      '</div>' +
      '<div class="skills">' + (D.skills || []).map(function (g, gi) {
        return '<div class="skill-group" data-reveal style="--d:' + (gi * 90) + 'ms"><h3>' + esc(g.group) + '</h3><ul>' + g.items.map(function (it) {
          return '<li class="is-' + it[1] + '"><span>' + esc(it[0]) + '</span>' + (it[1] === 'learning' ? '<span class="tag mono">' + esc(u('about.learning')) + '</span>' : '') + '</li>';
        }).join('') + '</ul></div>';
      }).join('') + '</div></section>' +
      '<section class="section container"><div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('about.edu'))]) + '</h2></div>' +
      tl(D.education || []) +
      (certs.length ? '<div class="s-head" style="margin-top:72px"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('about.certs'))]) + '</h2></div>' + certRows(certs) : '') +
      '<div class="rule" data-reveal="rule"></div></section>' + footer();
  }

  function viewStack() {
    var gh = social('github');
    return '<section class="page-head container">' +
      '<div class="label" data-reveal><b>GitHub</b> · Tools</div>' +
      '<h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines([esc(u('stack.title'))]) + '</h1></section>' +
      '<section class="container" id="gh">' +
      '<div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('stack.gh'))]) + '</h2>' +
      '<span class="label gh-state" data-gh-state data-reveal><i></i><span>' + esc(u('stack.loading')) + '</span></span></div>' +
      '<div class="stats">' +
      ['repos', 'langs', 'since', 'stars'].map(function (k, i) {
        return '<div class="stat" data-stat="' + k + '" data-reveal style="--d:' + (i * 80) + 'ms"><div class="stat__v"><span class="skeleton" data-gh="' + k + '">00</span></div><div class="label" style="margin-top:8px">' + esc(u('stack.' + k)) + '</div></div>';
      }).join('') + '</div>' +
      '<div style="margin-top:56px" data-reveal><div class="label">' + esc(u('stack.langShare')) + '</div><div class="langbar" data-gh-langbar></div><div class="legend label" data-gh-legend></div></div>' +
      '<div style="margin-top:56px"><div class="s-head"><span class="label"><b>' + esc(u('stack.recent')) + '</b></span>' +
      (gh ? '<a class="label link-u" href="' + esc(gh.url) + '" target="_blank" rel="noopener">' + esc(u('stack.profile')) + ' ↗</a>' : '') + '</div>' +
      '<div data-gh-repos>' + [0, 1, 2, 3].map(function () { return '<div class="repo"><span class="repo__name"><span class="skeleton">repository-name</span></span><span class="repo__desc"><span class="skeleton">description of repository</span></span></div>'; }).join('') + '</div>' +
      '<div class="rule"></div></div></section>' +
      '<section class="section container"><div class="s-head"><h2 class="s-title" data-reveal-lines>' + lines([esc(u('stack.uses'))]) + '</h2></div>' +
      '<dl class="uses">' + (D.uses || []).map(function (x, i) { return '<div data-reveal style="--d:' + (i * 60) + 'ms"><dt>' + esc(x.k) + '</dt><dd>' + esc(x.v) + '</dd></div>'; }).join('') + '</dl></section>' + footer();
  }

  function viewContact() {
    var rows = socials.filter(function (s) { return s.id !== 'email'; }).map(function (s) {
      return { label: s.label, handle: handleOf(s.url), url: s.url, ext: isExternal(s.url) };
    });
    rows.push(P.cv ? { label: u('contact.cvRow'), handle: u('contact.cvHandle'), url: P.cv, ext: false, dl: true } : { label: u('contact.cvRow'), handle: u('contact.cvPage'), url: '#/cv', ext: false });
    return '<section class="page-head container" style="padding-bottom:0">' +
      '<div class="label" data-reveal>' + (P.available ? '<span class="acc">●</span> ' : '') + '<b>' + esc(t(P.availability)) + '</b></div>' +
      '<h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines([esc(u('contact.title'))]) + '</h1>' +
      '<p class="case-summary" data-reveal style="--d:200ms">' + esc(u('contact.lead')) + '</p>' +
      '<button type="button" class="contact-email" data-copy="' + esc(P.email) + '" data-cursor="copy" data-reveal style="--d:300ms">' + esc(P.email) + '</button>' +
      '<div class="contact-hint label" data-reveal style="--d:400ms"><span>↑ ' + esc(u('contact.copy')) + '</span><a class="link-u" href="mailto:' + esc(P.email) + '">' + esc(u('contact.mail')) + ' ↗</a><span>' + esc(u('contact.local')) + ': <span data-clock></span></span></div>' +
      '<div class="socials">' + rows.map(function (r, i) {
        return '<a class="social" href="' + esc(r.url) + '"' + (r.ext ? ' target="_blank" rel="noopener"' : '') + (r.dl ? ' download' : '') + ' data-cursor="open" data-reveal style="--d:' + (i * 70) + 'ms">' +
          '<span class="social__idx">' + pad2(i + 1) + '</span><span class="social__name">' + esc(r.label) + '</span><span class="social__handle mono">' + esc(r.handle) + '</span><span class="social__arr" aria-hidden="true">' + (r.dl ? '↓' : '→') + '</span></a>';
      }).join('') + '</div></section>' + footer();
  }

  function viewCV() {
    var gh = social('github'), li = social('linkedin');
    var site = 'kien0710.github.io';
    var contacts = [esc(t(P.location)), '<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + '</a>']
      .concat(gh ? ['<a href="' + esc(gh.url) + '">' + esc(handleOf(gh.url)) + '</a>'] : [])
      .concat(li ? ['<a href="' + esc(li.url) + '">LinkedIn</a>'] : [])
      .concat(['<a href="https://' + site + '">' + site + '</a>']);
    function list(x) { return Array.isArray(x) ? x.map(t) : [t(x)]; }
    function sec(title, body) { return '<section class="cv__sec"><h2 class="cv__h">' + esc(title) + '</h2>' + body + '</section>'; }
    var exp = (D.experience || []).map(function (e) {
      return '<div class="cv__item"><div class="cv__row"><b>' + esc(t(e.title)) + ' · ' + esc(t(e.org)) + '</b><span>' + esc(t(e.period)) + '</span></div>' +
        '<ul>' + (e.bullets || []).map(function (b) { return '<li>' + esc(t(b.k)) + ': ' + esc(t(b.v)) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    var proj = D.projects.filter(function (p) { return p.type !== 'mobile' || p.role.vi !== 'Cá nhân'; }).map(function (p) {
      var pts = list(p.solution).slice(0, 3);
      var link = p.code ? ' · <a href="' + esc(p.code) + '">' + esc(p.code.indexOf('/pulls') > 0 ? 'PR' : 'GitHub') + '</a>' : '';
      return '<div class="cv__item"><div class="cv__row"><b>' + esc(p.title) + '</b><span>' + esc(t(p.duration)) + '</span></div>' +
        '<div class="cv__sub">' + esc(t(p.role)) + ' · ' + esc(p.stack.join(', ')) + link + '</div>' +
        (pts.length > 1 ? '<ul>' + pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(t(p.summary)) + '</p>') + '</div>';
    }).join('');
    var skills = (D.skills || []).map(function (g) {
      return '<div class="cv__skill"><b>' + esc(g.group) + ':</b> ' + g.items.map(function (it) { return esc(it[0]) + (it[1] === 'learning' ? ' (' + esc(u('cv.learning')) + ')' : ''); }).join(', ') + '</div>';
    }).join('');
    var certsCv = (D.certifications || []).filter(function (c) { return c && c.title; }).map(function (c) {
      var sub = c.items && c.items.length ? '<div class="cv__sub">' + c.items.slice(0, c.cvItems || 5).map(t).map(esc).join(', ') + (c.items.length > (c.cvItems || 5) ? '…' : '') + '</div>' : '';
      return '<div class="cv__item"><div class="cv__row"><b>' + esc(t(c.title)) + (c.issuer ? ' · ' + esc(t(c.issuer)) : '') + (c.url ? ' · <a href="' + esc(c.url) + '">' + esc(u('about.certView')) + '</a>' : '') + '</b><span>' + esc(t(c.date) || String(c.year || '')) + '</span></div>' + sub + '</div>';
    }).join('');
    var edu = (D.education || []).map(function (e) {
      return '<div class="cv__row"><b>' + esc(t(e.title)) + ' · ' + esc(t(e.org)) + '</b><span>' + esc(t(e.period)) + '</span></div>';
    }).join('');
    return '<section class="page-head container cv-head no-print">' +
      '<div class="label" data-reveal><b>CV</b> · ' + esc(P.name) + '</div>' +
      '<h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines(['CV']) + '</h1>' +
      '<p class="case-summary" data-reveal style="--d:150ms">' + esc(u('cv.hint')) + '</p>' +
      '<div class="case-links" data-reveal style="--d:250ms"><button type="button" class="btn btn--acc" data-print data-magnetic>' + esc(u('cv.print')) + ' ' + arrow('down') + '</button>' +
      (P.cv ? '<a class="btn" href="' + esc(P.cv) + '" download>' + esc(u('hero.cv')) + '</a>' : '') + '</div></section>' +
      '<section class="container cv-wrap"><article class="cv" data-reveal="fade">' +
      '<header class="cv__top"><h1 class="cv__name">' + esc(P.name) + '</h1><div class="cv__role">' + esc(t(P.role)) + '</div><div class="cv__contact">' + contacts.join(' · ') + '</div></header>' +
      sec(u('cv.summary'), '<p>' + esc(t(P.headline)) + '</p>') +
      sec(u('cv.edu'), edu) +
      sec(u('cv.projects'), proj) +
      sec(u('cv.exp'), exp) +
      sec(u('cv.skills'), skills) +
      (certsCv ? sec(u('about.certs'), certsCv) : '') +
      '</article></section>' + '<div class="no-print">' + footer() + '</div>';
  }

  function viewNotFound() {
    return '<section class="notfound container"><div class="label">ERR 404</div><h1 class="page-title" tabindex="-1" data-reveal-lines>' + lines(['404']) + '</h1>' +
      '<p class="case-summary" data-reveal>' + esc(u('notfound.title')) + '</p><a class="btn" href="#/" style="align-self:flex-start" data-reveal>← ' + esc(u('notfound.back')) + '</a></section>';
  }

  /* ------------------------------------------------------------------
     Router
     ------------------------------------------------------------------ */
  function parse() {
    var h = location.hash || '';
    if (h.indexOf('#/') !== 0) h = '#/';
    var parts = h.slice(2).split('?')[0].split('/').filter(Boolean);
    var name = parts[0] || 'home';
    if (name === 'work' && parts[1]) return { name: 'case', slug: decodeURIComponent(parts[1]), key: 'work/' + parts[1], path: '/' + parts.join('/') };
    if (['home', 'work', 'about', 'stack', 'cv', 'contact'].indexOf(name) < 0) return { name: '404', key: '404', path: '/' + parts.join('/') };
    return { name: name, key: name, path: name === 'home' ? '/' : '/' + name };
  }
  function viewFor(r) {
    switch (r.name) {
      case 'home': return viewHome();
      case 'work': return viewWork();
      case 'case': return viewCase(r.slug);
      case 'about': return viewAbout();
      case 'stack': return viewStack();
      case 'contact': return viewContact();
      case 'cv': return viewCV();
      default: return viewNotFound();
    }
  }
  function titleFor(r) {
    if (r.name === 'home') return P.name + ' — ' + t(P.role);
    if (r.name === 'case') {
      var p = D.projects.filter(function (x) { return x.slug === r.slug; })[0];
      return (p ? p.title : '404') + ' — ' + P.name;
    }
    if (r.name === '404') return '404 — ' + P.name;
    return u('nav.' + r.name) + ' — ' + P.name;
  }

  var app = $('#app');
  function render(r) {
    state.route = r;
    teardownView();
    app.innerHTML = viewFor(r);
    document.title = titleFor(r);
    updateNav();
    enhance(app);
  }

  function onRoute() {
    var r = parse();
    if (state.route && r.key === state.route.key) return;
    if (state.busy) { state.queued = true; return; }
    navigate(r);
  }

  function navigate(r) {
    state.busy = true;
    var push = state.push; state.push = false;
    if (state.route) state.scrollMemo[state.route.key] = window.scrollY;
    closeMenu(true); closePalette(true); hidePreview();
    var target = push ? 0 : (state.scrollMemo[r.key] || 0);

    var done = function () {
      state.busy = false;
      if (state.queued) { state.queued = false; var nr = parse(); if (!state.route || nr.key !== state.route.key) navigate(nr); }
    };

    if (reduce) {
      render(r); window.scrollTo(0, target); revealPage(); focusTitle();
      app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
      done(); return;
    }

    var curtain = $('#curtain'), label = $('#curtainLabel');
    curtain.getAnimations().forEach(function (a) { a.cancel(); });
    curtain.classList.add('is-active');
    typeText(label, '~' + (r.name === 'home' ? '/' : r.path), 260);
    var aIn = curtain.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 560, easing: EASE_IO, fill: 'forwards' });
    app.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-6vh)', opacity: .4 }], { duration: 560, easing: EASE_IO });

    aIn.finished.then(function () {
      render(r);
      window.scrollTo(0, target);
      updateHeaderNow();
      return wait(140);
    }).then(function () {
      var aOut = curtain.animate([{ clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 700, easing: EASE_IO, fill: 'forwards' });
      aIn.cancel();
      app.animate([{ transform: 'translateY(8vh)' }, { transform: 'none' }], { duration: 1000, easing: EASE_OUT });
      setTimeout(revealPage, 220);
      return aOut.finished;
    }).then(function () {
      curtain.getAnimations().forEach(function (a) { a.cancel(); });
      curtain.classList.remove('is-active');
      focusTitle();
      done();
    }).catch(function () {
      curtain.getAnimations().forEach(function (a) { a.cancel(); });
      curtain.classList.remove('is-active');
      done();
    });
  }

  // Đưa focus về tiêu đề trang mới để trình đọc màn hình & bàn phím bắt đầu đúng chỗ
  function focusTitle() {
    var h1 = $('h1', app);
    if (!h1) return;
    try { h1.focus({ preventScroll: true }); } catch (e) { h1.focus(); }
  }

  function typeText(el, text, dur) {
    el.textContent = '';
    var i = 0, n = text.length, step = Math.max(12, dur / Math.max(1, n));
    clearInterval(el._ti);
    el._ti = setInterval(function () { i++; el.textContent = '→ ' + text.slice(0, i); if (i >= n) clearInterval(el._ti); }, step);
  }

  function updateNav() {
    var base = state.route.name === 'case' ? 'work' : state.route.name;
    $$('[data-route]').forEach(function (a) {
      var on = a.getAttribute('data-route') === base;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ------------------------------------------------------------------
     View enhancement (reveal, counters, interactions)
     ------------------------------------------------------------------ */
  var viewCleanups = [];
  var revealObserver = null;
  function teardownView() {
    viewCleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    viewCleanups = [];
    if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
    marquee.el = null; parallaxEls = [];
  }

  function enhance(root) {
    // Hover roll / scramble
    $$('[data-scramble]', root).forEach(function (el) { el.addEventListener('mouseenter', function () { scramble(el); }); });
    // Copy
    $$('[data-copy]', root).forEach(function (el) { el.addEventListener('click', function () { copy(el.getAttribute('data-copy')); }); });
    // Smooth scroll to section
    $$('[data-scroll]', root).forEach(function (el) {
      el.addEventListener('click', function () { var tg = $(el.getAttribute('data-scroll')); if (tg) smoothTo(tg.getBoundingClientRect().top + window.scrollY - 40); });
    });
    $$('[data-top]', root).forEach(function (el) { el.addEventListener('click', function () { smoothTo(0); }); });
    $$('[data-print]', root).forEach(function (el) { el.addEventListener('click', function () { window.print(); }); });
    // Filters
    $$('[data-filter]', root).forEach(function (b) { b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter'), true); }); });
    if (state.route.name === 'work') applyFilter(state.filter, false);
    // Work rows preview
    bindPreview(root);
    // Magnetic buttons
    if (mqFine.matches && !reduce) $$('[data-magnetic]', root).forEach(magnetic);
    // Marquee
    var m = $('[data-marquee]', root); if (m) marquee.init(m);
    // Parallax
    parallaxEls = $$('[data-parallax]', root);
    // GitHub
    if (state.route.name === 'stack') loadGithub().then(fillGithub);
    // Clock in content
    tickClock();
    // Before reveal: hidden state is CSS-driven; on non-boot direct loads, reveal immediately
  }

  function revealPage() {
    if (revealObserver) revealObserver.disconnect();
    var targets = $$('[data-reveal], [data-reveal-lines], [data-count], [data-count-text], .langbar', app);
    if (!('IntersectionObserver' in window)) { targets.forEach(inView); return; }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { inView(en.target); revealObserver.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    targets.forEach(function (el) {
      // Phần tử đã nằm trong màn hình đầu tiên (kể cả sát mép dưới) → hiện ngay, không chờ cuộn
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && r.height > 0) inView(el);
      else revealObserver.observe(el);
    });
  }
  function inView(el) {
    el.classList.add('is-in');
    if (el.hasAttribute('data-count')) countUp(el, +el.getAttribute('data-count'), el.textContent.replace(/[\d]/g, ''));
    if (el.hasAttribute('data-count-text')) countText(el, el.getAttribute('data-count-text'));
  }
  function countUp(el, to, suffix) {
    if (reduce || !to) return;
    var start = performance.now(), dur = 1200;
    (function f(now) {
      var k = clamp((now - start) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e) + suffix;
      if (k < 1) requestAnimationFrame(f);
    })(start);
  }
  // "−92%" / "120ms" / "10k" → đếm số, giữ tiền tố/hậu tố
  function countText(el, str) {
    var m = String(str).match(/^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/);
    if (!m || reduce) return;
    var to = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, start = performance.now(), dur = 1300;
    (function f(now) {
      var k = clamp((now - start) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = m[1] + (to * e).toFixed(dec) + m[3];
      if (k < 1) requestAnimationFrame(f); else el.textContent = str;
    })(start);
  }

  var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-<>*#';
  function scramble(el) {
    if (reduce || el._scr) return;
    var orig = el.getAttribute('data-orig') || el.textContent; el.setAttribute('data-orig', orig);
    var frame = 0, total = 16; el._scr = true;
    (function f() {
      var out = '';
      for (var i = 0; i < orig.length; i++) {
        var ch = orig[i];
        out += (ch === ' ' || i < (frame / total) * orig.length) ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (++frame <= total) requestAnimationFrame(f); else { el.textContent = orig; el._scr = false; }
    })();
  }

  function applyFilter(f, animate) {
    state.filter = f;
    var list = $('.work-list', app); if (!list) return;
    $$('[data-filter]', app).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === f)); });
    var n = 0;
    $$('.work-row', list).forEach(function (row) {
      var show = f === 'all' || row.getAttribute('data-type') === f;
      row.classList.toggle('is-hidden', !show);
      if (show) { row.style.setProperty('--d', (n * 60) + 'ms'); n++; }
    });
    var empty = $('.work-empty', app); if (empty) empty.hidden = n > 0;
    if (animate && !reduce) { list.classList.remove('is-filtering'); void list.offsetWidth; list.classList.add('is-filtering'); }
  }

  function magnetic(el) {
    var move = function (e) {
      var r = el.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transition = 'transform 200ms ' + EASE_OUT + ', color 450ms ' + EASE_OUT + ', border-color 450ms ' + EASE_OUT;
      el.style.transform = 'translate(' + (dx * 10).toFixed(1) + 'px,' + (dy * 8).toFixed(1) + 'px)';
    };
    var leave = function () {
      el.style.transition = 'transform 700ms ' + EASE_OUT + ', color 450ms ' + EASE_OUT + ', border-color 450ms ' + EASE_OUT;
      el.style.transform = '';
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
  }

  function smoothTo(y) {
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ------------------------------------------------------------------
     Toast & clipboard
     ------------------------------------------------------------------ */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }
  function copy(text) {
    var ok = function () { toast(u('contact.copied') + ': ' + text); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, function () { legacyCopy(text) ? ok() : (location.href = 'mailto:' + text); });
    } else { legacyCopy(text) ? ok() : (location.href = 'mailto:' + text); }
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }

  /* ------------------------------------------------------------------
     GitHub (live with cache + fallback)
     ------------------------------------------------------------------ */
  var LANG_COLORS = { SQL: '#e38c00', 'C# / .NET': '#178600', TypeScript: '#3178c6', JavaScript: '#f1e05a', Go: '#00ADD8', Python: '#3572A5', Rust: '#dea584', Shell: '#89e051', Java: '#b07219', 'C#': '#178600', 'C++': '#f34b7d', C: '#555555', HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', Kotlin: '#A97BFF', Swift: '#F05138', PHP: '#4F5D95', Dart: '#00B4AB', Ruby: '#701516', SCSS: '#c6538c', Svelte: '#ff3e00' };
  var ghPromise = null;
  function loadGithub() {
    if (ghPromise) return ghPromise;
    var user = D.githubUser, fb = D.githubFallback;
    var fallback = function () {
      var shares = [38, 24, 18, 12, 8];
      return { live: false, repos: fb.repos, stars: fb.stars, followers: fb.followers, since: fb.since, langs: fb.languages.map(function (l, i) { return { name: l, share: shares[i] || 4 }; }), recent: fb.recent };
    };
    if (!user || user === 'your-github' || !window.fetch) return (ghPromise = Promise.resolve(fallback()));
    var key = 'pf-gh2-' + user, cached = null;
    try { cached = JSON.parse(store(key) || 'null'); } catch (e) {}
    if (cached && Date.now() - cached.ts < 3600e3) return (ghPromise = Promise.resolve(cached.data));
    var api = 'https://api.github.com/users/' + encodeURIComponent(user);
    ghPromise = Promise.all([fetch(api), fetch(api + '/repos?per_page=100&sort=pushed')]).then(function (res) {
      if (!res[0].ok || !res[1].ok) throw new Error('gh');
      return Promise.all([res[0].json(), res[1].json()]);
    }).then(function (j) {
      var userJ = j[0], repos = j[1].filter(function (r) { return !r.fork; });
      var stars = 0, lc = {}, total = 0;
      repos.forEach(function (r) { stars += r.stargazers_count; if (r.language) { lc[r.language] = (lc[r.language] || 0) + 1; total++; } });
      var langs = Object.keys(lc).sort(function (a, b) { return lc[b] - lc[a]; }).slice(0, 6).map(function (l) { return { name: l, share: Math.round(lc[l] / total * 100) }; });
      var data = {
        live: true, repos: userJ.public_repos, stars: stars, followers: userJ.followers, langs: langs,
        since: userJ.created_at ? +userJ.created_at.slice(0, 4) : '',
        recent: repos.slice(0, 6).map(function (r) {
          var info = (D.githubRepoInfo || {})[r.name] || {};
          return { name: info.title || r.name, lang: info.lang || r.language || '—', stars: r.stargazers_count, desc: r.description || t(info.desc) || '', url: r.html_url };
        })
      };
      store(key, JSON.stringify({ ts: Date.now(), data: data }));
      return data;
    }).catch(function () { return cached ? cached.data : fallback(); });
    return ghPromise;
  }
  function fillGithub(d) {
    if (!state.route || state.route.name !== 'stack') return;
    if (D.githubLanguages && D.githubLanguages.length) {
      var eq = Math.round(100 / D.githubLanguages.length);
      d = Object.assign({}, d, { langs: D.githubLanguages.map(function (l) { return { name: l, share: eq, manual: true }; }) });
    }
    var st = $('[data-gh-state]', app);
    if (st) { st.classList.toggle('is-live', d.live); $('span', st).textContent = d.live ? u('stack.live') : u('stack.sample'); }
    var vals = { repos: d.repos, stars: d.stars, followers: d.followers, langs: d.langs.length, since: d.since || '—' };
    var starBox = $('[data-stat="stars"]', app); if (starBox && !(d.stars > 0)) starBox.hidden = true;
    // Nếu revealPage chưa chạy, nó sẽ tự nhặt các phần tử [data-count]/.langbar mới;
    // nếu đã chạy thì đăng ký thêm với observer hiện tại.
    $$('[data-gh]', app).forEach(function (el) {
      var v = vals[el.getAttribute('data-gh')];
      el.classList.remove('skeleton'); el.textContent = v;
      if (el.getAttribute('data-gh') === 'since' || typeof v !== 'number') return; // năm: không đếm
      el.setAttribute('data-count', v);
      if (revealObserver) revealObserver.observe(el);
    });
    var bar = $('[data-gh-langbar]', app), legend = $('[data-gh-legend]', app);
    if (bar) bar.innerHTML = d.langs.map(function (l, i) { return '<i style="--c:' + (LANG_COLORS[l.name] || '#888') + ';--w:' + l.share + ';--d:' + (i * 90) + 'ms" title="' + esc(l.name) + ' ' + l.share + '%"></i>'; }).join('');
    if (legend) legend.innerHTML = d.langs.map(function (l) { return '<span><span class="repo__lang"><i style="--c:' + (LANG_COLORS[l.name] || '#888') + '"></i></span>' + esc(l.name) + (l.manual ? '' : ' ' + l.share + '%') + '</span>'; }).join('');
    if (bar) { bar.classList.remove('is-in'); void bar.offsetWidth; if (revealObserver) { revealObserver.unobserve(bar); revealObserver.observe(bar); } }
    var list = $('[data-gh-repos]', app);
    if (list) list.innerHTML = d.recent.map(function (r, i) {
      var ext = /^https?:/.test(r.url);
      return '<a class="repo" href="' + esc(r.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' data-cursor="open" data-reveal style="--d:' + (i * 60) + 'ms">' +
        '<span class="repo__name">' + esc(r.name) + '</span><span class="repo__desc">' + esc(r.desc) + '</span>' +
        '<span class="repo__lang"><i style="--c:' + (LANG_COLORS[r.lang] || '#888') + '"></i>' + esc(r.lang) + '</span><span class="repo__stars">★ ' + r.stars + '</span></a>';
    }).join('');
    if (list && revealObserver) $$('[data-reveal]', list).forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------
     Cursor + preview + marquee + parallax + header (1 vòng rAF)
     ------------------------------------------------------------------ */
  var cursorEl = $('#cursor'), cursorLabel = $('#cursorLabel');
  var previewEl = $('#preview'), previewImg = $('#previewImg');
  var mouse = { x: innerWidth / 2, y: innerHeight / 2, seen: false };
  var cur = { x: mouse.x, y: mouse.y };
  var pv = { x: mouse.x, y: mouse.y, rot: 0, on: false };
  var useCursor = mqFine.matches && !reduce;
  if (useCursor) { html.classList.add('has-cursor'); cursorEl.classList.add('is-hidden'); }

  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (!mouse.seen) { mouse.seen = true; cur.x = pv.x = mouse.x; cur.y = pv.y = mouse.y; cursorEl.classList.remove('is-hidden'); }
  }, { passive: true });
  document.addEventListener('pointerleave', function () { cursorEl.classList.add('is-hidden'); });
  document.documentElement.addEventListener('mouseleave', function () { cursorEl.classList.add('is-hidden'); });
  document.documentElement.addEventListener('mouseenter', function () { cursorEl.classList.remove('is-hidden'); });

  document.addEventListener('pointerover', function (e) {
    if (!useCursor) return;
    var el = e.target.closest ? e.target.closest('[data-cursor], a, button, input, [role="option"]') : null;
    setCursor(el);
  });
  function setCursor(el) {
    var mode = el ? (el.getAttribute('data-cursor') || (el.tagName === 'INPUT' ? 'text' : 'hover')) : '';
    cursorEl.classList.remove('is-hover', 'is-label', 'is-text');
    if (!mode) return;
    if (mode === 'hover') cursorEl.classList.add('is-hover');
    else if (mode === 'text') cursorEl.classList.add('is-text');
    else { cursorLabel.textContent = u('cursor.' + mode); cursorEl.classList.add('is-label'); }
  }
  document.addEventListener('pointerdown', function () { cursorEl.animate([{ scale: 1 }, { scale: .8 }, { scale: 1 }], { duration: 300, easing: EASE_OUT }); });

  function bindPreview(root) {
    if (!mqFine.matches || reduce) return;
    $$('.work-row', root).forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        var p = D.projects.filter(function (x) { return x.slug === row.getAttribute('data-slug'); })[0];
        if (!p) return;
        var src = cover(p);
        if (previewImg.getAttribute('src') !== src) previewImg.setAttribute('src', src);
        if (!pv.on) { pv.x = mouse.x; pv.y = mouse.y; }
        pv.on = true; previewEl.classList.add('is-on');
      });
      row.addEventListener('mouseleave', hidePreview);
    });
  }
  function hidePreview() { pv.on = false; previewEl.classList.remove('is-on'); }

  var marquee = {
    el: null, x: 0, w: 0, dir: 1, visible: false, io: null,
    init: function (el) {
      this.el = el; this.x = 0; this.w = 0; this.visible = false;
      var self = this;
      if (this.io) this.io.disconnect();
      this.io = new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; });
      this.io.observe(el);
      requestAnimationFrame(function () { var first = el.firstElementChild; self.w = first ? first.offsetWidth * 3 : 0; });
    },
    tick: function (vel) {
      if (!this.el || !this.visible || !this.w || reduce) return;
      if (vel > 0.5) this.dir = 1; else if (vel < -0.5) this.dir = -1;
      this.x -= (0.6 + Math.min(Math.abs(vel) * 0.35, 14)) * this.dir;
      if (this.x <= -this.w) this.x += this.w; if (this.x > 0) this.x -= this.w;
      this.el.style.transform = 'translate3d(' + this.x.toFixed(2) + 'px,0,0)';
    }
  };

  var parallaxEls = [];
  var header = $('#header'), scrollHud = $('#scrollHud'), hudNum = $('span', scrollHud);
  var lastY = window.scrollY, vel = 0, lastHeaderY = window.scrollY;
  function updateHeaderNow() { lastY = lastHeaderY = window.scrollY; header.classList.remove('is-hidden'); header.classList.toggle('is-scrolled', lastY > 10); }

  function loop() {
    // cursor
    if (useCursor) {
      cur.x = lerp(cur.x, mouse.x, .22); cur.y = lerp(cur.y, mouse.y, .22);
      cursorEl.style.transform = 'translate3d(' + cur.x.toFixed(2) + 'px,' + cur.y.toFixed(2) + 'px,0)';
      // preview
      var px = pv.x, nx = lerp(pv.x, mouse.x, .12);
      pv.x = nx; pv.y = lerp(pv.y, mouse.y, .12);
      pv.rot = lerp(pv.rot, clamp((nx - px) * .6, -10, 10), .15);
      previewEl.style.transform = 'translate3d(' + pv.x.toFixed(2) + 'px,' + pv.y.toFixed(2) + 'px,0) rotate(' + pv.rot.toFixed(2) + 'deg)';
    }
    // scroll
    var y = window.scrollY, dy = y - lastY; lastY = y;
    vel = lerp(vel, dy, .2);
    marquee.tick(vel);
    if (Math.abs(y - lastHeaderY) > 6) {
      var menuOpen = !menu.hidden;
      header.classList.toggle('is-hidden', !menuOpen && y > lastHeaderY && y > 240 && !state.busy);
      lastHeaderY = y;
    }
    // Desktop: đưa chuột lên mép trên → hiện lại header
    if (useCursor && mouse.seen && mouse.y < 72 && header.classList.contains('is-hidden')) header.classList.remove('is-hidden');
    header.classList.toggle('is-scrolled', y > 10);
    var max = document.documentElement.scrollHeight - innerHeight;
    var pct = max > 0 ? Math.round(clamp(y / max, 0, 1) * 100) : 0;
    scrollHud.classList.toggle('is-off', !!(marquee.el && marquee.visible));
    var txt = ('00' + pct).slice(-3);
    if (hudNum.textContent !== txt) hudNum.textContent = txt;
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i], r = el.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      var k = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
      el.style.transform = 'translate3d(0,' + (-k * 14).toFixed(2) + '%,0)';
    }
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------
     Header: i18n static text, clock, theme, language, mobile menu
     ------------------------------------------------------------------ */
  function applyStatic() {
    html.setAttribute('lang', state.lang);
    $$('[data-i18n]').forEach(function (el) {
      var txt = u(el.getAttribute('data-i18n'));
      if (el.classList.contains('roll')) el.innerHTML = '<span class="roll__in" data-text="' + esc(txt) + '">' + esc(txt) + '</span>';
      else if (el.closest('.mobile-menu__list')) el.innerHTML = '<span>' + esc(txt) + '</span>';
      else el.textContent = txt;
    });
    $$('[data-profile]').forEach(function (el) { el.textContent = P[el.getAttribute('data-profile')]; });
    $$('[data-i18n-profile]').forEach(function (el) { el.textContent = t(P[el.getAttribute('data-i18n-profile')]); });
    $('#status').classList.toggle('is-off', !P.available);
    $('#langBtn').textContent = state.lang === 'vi' ? 'EN' : 'VI';
    $('#langBtn').setAttribute('aria-label', u('langBtn'));
    $('#themeBtn').setAttribute('aria-label', u('theme'));
    $('#paletteBtn').setAttribute('aria-label', u('paletteBtn'));
    $('#menuBtn').setAttribute('aria-label', u('menu'));
    $('.logo').setAttribute('aria-label', u('home'));
    $('.skip-link').textContent = u('skip');
    $('#paletteInput').setAttribute('placeholder', u('palette.ph'));
    $('#mobileSocials').innerHTML = socials.map(function (s) { return '<a href="' + esc(s.url) + '"' + (isExternal(s.url) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(s.label) + '</a>'; }).join('');
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    $('#paletteBtn').innerHTML = '<kbd>' + (isMac ? '⌘' : 'Ctrl') + '</kbd><kbd>K</kbd>';
  }

  var clockFmt;
  try { clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: P.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); }
  catch (e) { clockFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); }
  function tickClock() {
    var s = clockFmt.format(new Date());
    $('#clock').textContent = s + ' ' + P.tzLabel;
    $$('[data-clock]').forEach(function (el) { el.textContent = s + ' ' + P.tzLabel; });
  }

  function setTheme(th) {
    html.setAttribute('data-theme', th); store('pf-theme', th);
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', th === 'light' ? '#f3f2ee' : '#0b0b0c');
  }
  function toggleTheme() {
    var next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    if (document.startViewTransition && !reduce) document.startViewTransition(function () { setTheme(next); });
    else setTheme(next);
  }
  function toggleLang() {
    state.lang = state.lang === 'vi' ? 'en' : 'vi'; store('pf-lang', state.lang);
    applyStatic();
    var y = window.scrollY;
    var swap = function () { render(state.route); window.scrollTo(0, y); $$('[data-reveal], [data-reveal-lines]', app).forEach(function (el) { el.classList.add('is-in'); }); revealPage(); };
    if (reduce) { swap(); return; }
    var a = app.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(6px)' }], { duration: 220, easing: EASE_OUT });
    a.finished.then(function () { swap(); app.animate([{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 380, easing: EASE_OUT }); });
  }

  var menuBtn = $('#menuBtn'), menu = $('#mobileMenu');
  function openMenu() {
    menu.hidden = false; void menu.offsetWidth;
    menu.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true');
    $$('.mobile-menu__list a span', menu).forEach(function (s, i) { s.style.transitionDelay = (180 + i * 60) + 'ms'; });
    document.body.style.overflow = 'hidden';
    header.classList.remove('is-hidden');
  }
  function closeMenu(instant) {
    if (menu.hidden) return;
    menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false');
    $$('.mobile-menu__list a span', menu).forEach(function (s) { s.style.transitionDelay = '0ms'; });
    document.body.style.overflow = '';
    setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, instant ? 0 : 700);
  }
  menuBtn.addEventListener('click', function () { menuBtn.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu(); });
  window.addEventListener('resize', function () { if (innerWidth > 820) closeMenu(true); marquee.el && marquee.init(marquee.el); });

  /* ------------------------------------------------------------------
     Command palette
     ------------------------------------------------------------------ */
  var pal = $('#palette'), palInput = $('#paletteInput'), palList = $('#paletteList');
  var palItems = [], palSel = 0, palReturn = null;
  function commands() {
    var c = [];
    ['home', 'work', 'about', 'stack', 'cv', 'contact'].forEach(function (r) {
      c.push({ label: u('palette.go') + ': ' + u('nav.' + r), hint: u('palette.go'), run: function () { go(r === 'home' ? '/' : '/' + r); } });
    });
    D.projects.forEach(function (p) { c.push({ label: p.title, hint: u('palette.project'), run: function () { go('/work/' + p.slug); } }); });
    c.push({ label: u('palette.copyEmail'), hint: P.email, run: function () { copy(P.email); } });
    var gh = social('github'), li = social('linkedin');
    if (gh) c.push({ label: u('palette.openGh'), hint: u('palette.link') + ' ↗', run: function () { window.open(gh.url, '_blank', 'noopener'); } });
    if (li) c.push({ label: u('palette.openLi'), hint: u('palette.link') + ' ↗', run: function () { window.open(li.url, '_blank', 'noopener'); } });
    if (P.cv) c.push({ label: u('palette.cv'), hint: 'PDF', run: function () { var a = document.createElement('a'); a.href = P.cv; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); } });
    else c.push({ label: u('hero.viewCv'), hint: 'CV', run: function () { go('/cv'); } });
    c.push({ label: u('palette.theme'), hint: u('palette.action'), run: toggleTheme });
    c.push({ label: u('palette.lang'), hint: u('palette.action'), run: toggleLang });
    return c;
  }
  function fuzzy(q, s) {
    q = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); s = s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (!q) return 1;
    var idx = s.indexOf(q); if (idx >= 0) return 100 - idx;
    var j = 0, score = 0, last = -1;
    for (var i = 0; i < s.length && j < q.length; i++) if (s[i] === q[j]) { score += (i === last + 1) ? 3 : 1; last = i; j++; }
    return j === q.length ? score : 0;
  }
  function renderPalette() {
    var q = palInput.value.trim();
    palItems = commands().map(function (c) { return { c: c, s: fuzzy(q, c.label + ' ' + c.hint) }; })
      .filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.c; });
    if (!q) palItems = commands();
    palSel = clamp(palSel, 0, Math.max(0, palItems.length - 1));
    palList.innerHTML = palItems.length ? palItems.map(function (c, i) {
      return '<li class="palette__item" role="option" id="pal-' + i + '" data-i="' + i + '" aria-selected="' + (i === palSel) + '"><span>' + esc(c.label) + '</span><span class="mono">' + esc(c.hint) + '</span></li>';
    }).join('') : '<li class="palette__empty mono">' + esc(u('palette.empty')) + '</li>';
    palInput.setAttribute('aria-activedescendant', palItems.length ? 'pal-' + palSel : '');
  }
  function moveSel(d) {
    if (!palItems.length) return;
    palSel = (palSel + d + palItems.length) % palItems.length;
    $$('.palette__item', palList).forEach(function (li, i) { li.setAttribute('aria-selected', String(i === palSel)); });
    var cur = $('#pal-' + palSel); if (cur) cur.scrollIntoView({ block: 'nearest' });
    palInput.setAttribute('aria-activedescendant', 'pal-' + palSel);
  }
  function openPalette() {
    if (!pal.hidden) return;
    palReturn = document.activeElement;
    pal.hidden = false; pal.classList.remove('is-closing');
    palInput.value = ''; palSel = 0; renderPalette();
    setTimeout(function () { palInput.focus(); }, 10);
  }
  function closePalette(instant) {
    if (pal.hidden) return;
    var fin = function () { pal.hidden = true; pal.classList.remove('is-closing'); if (palReturn && palReturn.focus && !instant) palReturn.focus(); };
    if (instant || reduce) { fin(); return; }
    pal.classList.add('is-closing'); setTimeout(fin, 160);
  }
  function runSel(i) {
    var c = palItems[i == null ? palSel : i]; if (!c) return;
    closePalette(true); setTimeout(c.run, 30);
  }
  palInput.addEventListener('input', function () { palSel = 0; renderPalette(); });
  palInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); runSel(); }
    else if (e.key === 'Tab') { e.preventDefault(); moveSel(e.shiftKey ? -1 : 1); }
  });
  palList.addEventListener('click', function (e) { var li = e.target.closest('.palette__item'); if (li) runSel(+li.getAttribute('data-i')); });
  palList.addEventListener('mousemove', function (e) {
    var li = e.target.closest('.palette__item'); if (!li) return;
    var i = +li.getAttribute('data-i'); if (i !== palSel) { palSel = i; moveSel(0); }
  });
  pal.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closePalette(); });
  $('#paletteBtn').addEventListener('click', openPalette);

  /* ------------------------------------------------------------------
     Global events
     ------------------------------------------------------------------ */
  function go(path) {
    var h = '#' + path;
    if (location.hash === h || (path === '/' && (location.hash === '' || location.hash === '#/'))) { smoothTo(0); return; }
    state.push = true; location.hash = path;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(a.getAttribute('href').slice(1));
  });
  window.addEventListener('hashchange', onRoute);
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'k') { e.preventDefault(); pal.hidden ? openPalette() : closePalette(); return; }
    if (k === 'escape') { if (!pal.hidden) closePalette(); else if (!menu.hidden) { closeMenu(); menuBtn.focus(); } return; }
    var typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
    if (!typing && k === '/' && pal.hidden) { e.preventDefault(); openPalette(); }
  });
  $('#themeBtn').addEventListener('click', toggleTheme);
  $('#langBtn').addEventListener('click', toggleLang);
  // Liên kết trong menu mobile → đóng menu
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });

  /* ------------------------------------------------------------------
     Boot sequence
     ------------------------------------------------------------------ */
  function buildTiles() {
    var tiles = $('#tiles'), mobile = innerWidth < 700;
    var c = mobile ? 3 : 6, r = mobile ? 6 : 4;
    tiles.style.setProperty('--tc', c); tiles.style.setProperty('--tr', r);
    var s = ''; for (var i = 0; i < c * r; i++) s += '<i></i>';
    tiles.innerHTML = s;
    return tiles;
  }

  function boot() {
    var pre = $('#preloader');
    var tiles = buildTiles();
    var certs = (D.certifications || []).map(function (c) { return c.short || t(c.title); }).join(' · ') || P.stackShort;
    var L = D.bootFacts && D.bootFacts.length
      ? [UI[state.lang].boot[0]].concat(D.bootFacts.map(t), [UI[state.lang].boot[4]])
      : UI[state.lang].boot.map(function (s) { return s.replace('{y}', P.yearsExperience || 1).replace('{n}', D.projects.length).replace('{c}', certs); });
    $('[data-hud-name]').textContent = P.name.toUpperCase();
    $('[data-hud-viewport]').textContent = innerWidth + '×' + innerHeight;
    var dateFmt = new Intl.DateTimeFormat(state.lang === 'vi' ? 'vi-VN' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    var updHud = function () { $('[data-hud-time]').textContent = clockFmt.format(new Date()) + ' ' + P.tzLabel; $('[data-hud-date]').textContent = dateFmt.format(new Date()).toUpperCase(); };
    updHud(); var hudTimer = setInterval(updHud, 1000);
    var countEl = $('[data-hud-count]'), barEl = $('[data-hud-bar]'), logEl = $('[data-hud-log]');
    var fontsReady = false, skip = false, logged = 0;
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { fontsReady = true; });
    setTimeout(function () { fontsReady = true; }, 1200); // không chờ quá lâu nếu mạng chậm
    var skipFn = function () { skip = true; };
    pre.addEventListener('click', skipFn);
    document.addEventListener('keydown', skipFn, { once: true });

    var start = performance.now(), MIN = 650, prog = 0;
    return new Promise(function (resolve) {
      (function f(now) {
        var timeK = clamp((now - start) / MIN, 0, 1);
        var target = fontsReady ? timeK : Math.min(timeK, .86);
        if (skip) target = 1;
        prog = skip ? 1 : lerp(prog, target, .2);
        if (target === 1 && prog > .995) prog = 1;
        countEl.textContent = ('00' + Math.floor(prog * 100)).slice(-3);
        barEl.style.transform = 'scaleX(' + prog.toFixed(4) + ')';
        var shouldLog = Math.min(L.length, Math.floor(prog * L.length + .2));
        while (logged < shouldLog) {
          var li = document.createElement('li');
          li.textContent = L[logged]; logEl.appendChild(li); logged++;
        }
        if (prog < 1) requestAnimationFrame(f); else resolve();
      })(start);
    }).then(function () {
      $('[data-hud-state]').textContent = 'READY';
      return wait(skip ? 50 : 120);
    }).then(function () {
      pre.classList.add('is-leaving');
      return wait(skip ? 120 : 260);
    }).then(function () {
      clearInterval(hudTimer);
      pre.removeEventListener('click', skipFn);
      tiles.classList.add('is-running');
      html.classList.remove('is-booting');
      sstore('pf-booted', '1');
      var cells = $$('i', tiles), order = cells.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; });
      var anims = cells.map(function (cell, i) {
        return cell.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 480, delay: order[i] * 12, easing: EASE_IO, fill: 'forwards' });
      });
      setTimeout(revealPage, 200);
      return Promise.all(anims.map(function (a) { return a.finished; }));
    }).then(function () {
      tiles.classList.remove('is-running'); tiles.innerHTML = '';
      state.booting = false;
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  applyStatic();
  tickClock(); setInterval(tickClock, 1000);
  var initial = parse();
  if (location.hash && location.hash.indexOf('#/') !== 0) history.replaceState(null, '', '#/');
  render(initial);
  window.scrollTo(0, 0);
  requestAnimationFrame(loop);
  if (state.booting) boot();
  else requestAnimationFrame(function () { revealPage(); });

  // Hook nhỏ để test tự động
  window.__pf = { state: state, go: go, parse: parse };
})();
