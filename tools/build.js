/* Sinh nội dung tĩnh từ assets/js/data.js vào index.html:
   - JSON-LD (schema.org Person) để Google hiểu trang là hồ sơ của ai
   - <noscript>: bản đọc được khi không chạy JavaScript (bot, trình đọc CV)
   - sitemap.xml
   Chạy: node tools/build.js   (publish-portfolio.ps1 tự chạy) */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
require(path.join(root, 'assets/js/data.js'));
const D = window.PORTFOLIO, P = D.profile;
const SITE = 'https://' + D.githubUser.toLowerCase() + '.github.io/';
const vi = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v.vi != null ? v.vi : v.en) : v;
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = x => Array.isArray(x) ? x.map(vi) : [vi(x)];

const socials = (D.socials || []).filter(s => s.url && /^https?:/.test(s.url));
const ld = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: P.name,
  jobTitle: vi(P.role),
  description: vi(P.headline),
  url: SITE,
  image: P.photo ? SITE + P.photo : undefined,
  email: 'mailto:' + P.email,
  address: { '@type': 'PostalAddress', addressLocality: vi(P.location), addressCountry: 'VN' },
  alumniOf: (D.education || []).map(e => ({ '@type': 'CollegeOrUniversity', name: vi(e.org) })),
  knowsAbout: (D.skills || []).flatMap(g => g.items.filter(i => i[1] !== 'learning').map(i => vi(i[0]))),
  sameAs: socials.map(s => s.url)
};

const sec = (h, body) => `<h2>${esc(h)}</h2>${body}`;
const noscript = `<noscript>
  <div class="ns">
    <h1>${esc(P.name)}</h1>
    <p><b>${esc(vi(P.role))}</b> · ${esc(vi(P.location))} · ${esc(vi(P.availability))}</p>
    <p>${esc(vi(P.headline))}</p>
    <p><a href="mailto:${esc(P.email)}">${esc(P.email)}</a>${socials.map(s => ` · <a href="${esc(s.url)}">${esc(s.label)}</a>`).join('')}</p>
    ${sec('Dự án', '<ul>' + D.projects.map(p => `<li><b>${esc(p.title)}</b> (${esc(vi(p.duration))}): ${esc(vi(p.summary))}${p.code ? ` <a href="${esc(p.code)}">Mã nguồn</a>` : ''}</li>`).join('') + '</ul>')}
    ${sec('Kinh nghiệm', '<ul>' + (D.experience || []).map(e => `<li><b>${esc(vi(e.title))}</b>, ${esc(vi(e.org))} (${esc(vi(e.period))})</li>`).join('') + '</ul>')}
    ${sec('Học vấn', '<ul>' + (D.education || []).map(e => `<li>${esc(vi(e.title))}, ${esc(vi(e.org))}${e.note ? ', ' + esc(vi(e.note)) : ''} (${esc(vi(e.period))})</li>`).join('') + '</ul>')}
    ${(D.certifications || []).length ? sec('Chứng chỉ', '<ul>' + D.certifications.map(c => `<li>${esc(vi(c.title))}${c.issuer ? ', ' + esc(vi(c.issuer)) : ''}${c.date ? ' (' + esc(c.date) + ')' : ''}</li>`).join('') + '</ul>') : ''}
    ${sec('Kỹ năng', '<p>' + (D.skills || []).map(g => `<b>${esc(vi(g.group))}:</b> ${g.items.map(i => esc(vi(i[0]))).join(', ')}`).join('<br>') + '</p>')}
  </div>
</noscript>`;

const idxPath = path.join(root, 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');
const ldTag = `<script type="application/ld+json" id="ld-person">${JSON.stringify(ld)}</script>`;
if (/<script type="application\/ld\+json" id="ld-person">[\s\S]*?<\/script>/.test(html)) html = html.replace(/<script type="application\/ld\+json" id="ld-person">[\s\S]*?<\/script>/, () => ldTag);
else html = html.replace('</head>', ldTag + '\n</head>');
html = html.replace(/<noscript>\s*<div class="ns">[\s\S]*?<\/noscript>|<noscript>\s*<div style=[\s\S]*?<\/noscript>/, () => noscript);
fs.writeFileSync(idxPath, html);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`);
console.log('build ok:', D.projects.length, 'projects,', (D.certifications || []).length, 'certs');
