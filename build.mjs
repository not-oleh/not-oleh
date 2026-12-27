// Draws the profile rack. Edit APPS below, then: node build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const DIR = fileURLToPath(new URL('.', import.meta.url));


const APPS = [
  { file: 'next-room', url: 'https://nextroom-app.pages.dev/', name: 'Next Room', meta: 'macOS 14.2+ · $4.99', lines: ['Put any Mac app in another room. Drag Spotify into', 'the kitchen, then shut the door on it.'],
    art: `<path d="M14 52V9H116V33H180V94H14V52H96M96 9V23M96 37V69M96 86V94M116 33V65M116 82V94" stroke-width="2.500"/>
      <path d="M96 69a17 17 0 0 0-15 17M116 65a17 17 0 0 1 15 17" class="o" stroke-width="1"/>
      <path d="M96 69H80" class="o door" style="transform-origin:96px 69px" stroke-width="2.500"/><path d="M116 65H132" class="o door b" style="transform-origin:116px 65px" stroke-width="2.500"/>
      <path d="M44 78L96 74L116 76L154 62" class="flow"/><circle cx="44" cy="78" r="5" class="of"/><circle cx="154" cy="62" r="11" class="f"/><path d="M151 67V58L158 56.500V65" class="p"/>
      <text x="20" y="22" class="t">Living room</text><text x="122" y="46" class="t">Kitchen</text>`,
    css: `.door{animation:door 6s ease-in-out infinite}.b{animation-name:doorb}@keyframes door{0%,40%,100%{transform:none}60%,80%{transform:rotate(-90deg)}}@keyframes doorb{0%,40%,100%{transform:none}60%,80%{transform:rotate(90deg)}}` },
  { file: 'specloupe', url: 'https://specloupe.pages.dev/', name: 'SpecLoupe', meta: 'macOS 14+ · $4.99', lines: ['Measure any window on your Mac. Click a button to', 'copy it as SwiftUI, CSS or an agent prompt.'],
    art: `<rect x="10" y="10" width="174" height="84" stroke-width="1" stroke-dasharray="4 3"/><rect x="24" y="44" width="70" height="26" rx="4" class="f"/><path d="M42 57H76" class="p" stroke-width="3"/><rect x="108" y="44" width="62" height="26" rx="4"/><path d="M122 57H156" stroke-width="3"/>
      <g class="s1"><rect x="21.500" y="41.500" width="75" height="31" class="o"/><path d="M59 11V40M59 74V93M97 57H107" class="o" stroke-width="1"/><rect x="21" y="24" width="50" height="14" class="of"/><text x="25" y="34.500" class="t">144×40</text></g>
      <g class="s2"><rect x="105.500" y="41.500" width="67" height="31" class="o"/><path d="M139 11V40M139 74V93M95 57H105M173 57H183" class="o" stroke-width="1"/><rect x="105" y="24" width="50" height="14" class="of"/><text x="109" y="34.500" class="t">120×40</text></g>
      <path d="M0 0L0 15L4 11.500L7 18L10 16.500L7 10.500L12 10Z" class="cur" fill="#111" stroke="#F4F1EA" stroke-width="1"/>`,
    css: `.s1{animation:a 5s steps(1) infinite}.s2{opacity:0;animation:b 5s steps(1) infinite}.cur{transform:translate(70px,58px);animation:c 5s ease-in-out infinite}@keyframes a{0%{opacity:1}48%,100%{opacity:0}}@keyframes b{0%{opacity:0}48%{opacity:1}97%{opacity:0}}@keyframes c{0%,36%,100%{transform:translate(70px,58px)}50%,88%{transform:translate(148px,60px)}}` },
  { file: 'gusset', name: 'Gusset', meta: 'Web', lines: ['Design a pop-up card, fold it on screen, then print', 'the pattern and cut it out.'],
    // An open card seen from the front corner, folding between two poses.
    art: (() => {
      // Spine from A to B; each cover turns about it. u: along the spine, r: out from it, a: angle from the floor.
      const P = (u, r, a) => { const y = r * Math.cos(a), z = r * Math.sin(a); return [58 + u * 62 - y * .1 + (y > 0 ? y * .42 : 0), 66 - u * 20 + y * .36 - z]; };
      const pose = deg => {
        const f = deg * Math.PI / 180, q = pts => 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z', w = 24;
        const back = (u, r) => P(u, r, Math.PI - (Math.PI - f)), corner = (u) => { const a = P(u, w, 0), b = back(u, w), s = P(u, 0, 0); return [a[0] + b[0] - s[0], a[1] + b[1] - s[1]]; };
        return [q([P(0, 0, 0), P(1, 0, 0), P(1, 62, 0), P(0, 62, 0)]), q([P(0, 0, 0), P(1, 0, 0), back(1, 56), back(0, 56)]),
          q([back(.25, w), back(.75, w), corner(.75), corner(.25)]), q([corner(.25), corner(.75), P(.75, w, 0), P(.25, w, 0)])];
      };
      const a = pose(112), b = pose(50);
      return `<g fill="#F4F1EA" stroke-linejoin="round" transform="translate(26 15) scale(.84)">` + a.map((d, i) => `<path class="st${i > 1 ? ' o' : ''}" d="${d}"/><path class="mv${i > 1 ? ' o' : ''}" d="${d}"><animate attributeName="d" dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.15;.5;.65;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" values="${[a[i], a[i], b[i], b[i], a[i]].join(';')}"/></path>`).join('') + '</g>';
    })(), css: '' },
];

const CSS = `text{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;fill:#111}.m{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:12px;fill:#5b574e}
.a{fill:none;stroke:#111;stroke-width:1.500}.o{stroke:#FF4D00}.of{fill:#FF4D00;stroke:none}.f{fill:#111;stroke:none}.p{stroke:#F4F1EA}.t{font:600 9.500px ui-monospace,Menlo,Consolas,monospace;stroke:none}
.flow{stroke-dasharray:4 3;animation:fl 1s linear infinite}@keyframes fl{from{stroke-dashoffset:7}}.st{display:none}`;
const CALM = `@media (prefers-reduced-motion:reduce){*{animation:none!important}.mv{display:none}.st{display:inline}}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// preserveAspectRatio: Safari rounds image heights and would otherwise shrink each row by a different amount.
const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><style>${CSS}${css}${CALM}</style><rect width="${w}" height="${h}" fill="#F4F1EA"/>${body}</svg>\n`;
const line = d => `<path d="${d}" fill="none" stroke="#111"/>`;
const jack = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#F4F1EA" stroke="#111"/><circle cx="${x}" cy="${y}" r="7" fill="#111"/>`;
/* Cable from (x1,y1) to (x2,y2). It leaves and arrives vertically, so pieces in separate
   images meet at the seam. Only the control points sway, never the ends. */
const cable = (x1, y1, x2, y2, sway, dur) => {
  const h = Math.abs(y2 - y1) * .6 + 8, d = s => `M${x1} ${y1}C${x1 + s} ${y1 + h} ${x2 + s} ${y2 - h} ${x2} ${y2}`;
  const one = (stroke, w) => `<path class="st" d="${d(0)}" fill="none" stroke="${stroke}" stroke-width="${w}"/><path class="mv" d="${d(-sway)}" fill="none" stroke="${stroke}" stroke-width="${w}"><animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${[d(-sway), d(sway), d(-sway)].join(';')}"/></path>`;
  return one('#111', 7) + one('#FF4D00', 5);
};
const plug = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#FF4D00"/>`;

const W = 840, X = 615;                 // X: where the cable crosses from one image to the next
const files = {};
files['header'] = svg(W, 132, 'Oleh. Mac menu bar apps and a pop-up card designer.', '', `${line(`M0 .5H${W}`)}
  <text x="-4" y="88" font-size="84" font-weight="700" letter-spacing="-4.500">Oleh</text><text x="206" y="62" font-size="19">Mac menu bar apps and</text><text x="206" y="87" font-size="19">a pop-up card designer.</text>
  ${jack(X + 8, 48)}${cable(X + 8, 48, X, 132, 9, 4.2)}${plug(X + 8, 48)}
  <g class="a">${Array.from({ length: 21 }, (_, i) => `<path d="M${661 + i * 8.500} ${i % 5 ? 44 : 36}V60" stroke-width="1"/>`).join('')}<path d="M661 32V64" class="o scan" stroke-width="3"/></g><text x="661" y="86" class="m">MADE IN SWITZERLAND</text>`
).replace(CALM, `.scan{animation:sc 7s ease-in-out infinite alternate}@keyframes sc{to{transform:translateX(170px)}}${CALM}`);
APPS.forEach((p, i) => {
  const H = 150, last = i === APPS.length - 1, no = String(i + 1).padStart(2, '0');
  files[p.file] = svg(W, H, `${p.name}, ${p.meta}. ${p.lines.join(' ')}`, p.css, `${line(`M0 .5H${W}`)}
    <text x="0" y="50" font-size="34" font-weight="700" letter-spacing="-1.500">${no}</text>
    <text x="68" y="49" font-size="29" font-weight="700" letter-spacing="-.8">${p.name}</text><circle cx="73" cy="68" r="4" fill="#FF4D00" stroke="#111"/><text x="85" y="72" class="m">${esc(p.meta)}</text>
    ${p.lines.map((l, n) => `<text x="68" y="${100 + n * 21}" font-size="16">${esc(l)}</text>`).join('')}
    ${jack(X + 8, 46)}${last ? '' : jack(X + 8, 100)}${cable(X, 0, X + 8, 46, 7, 3.6 + i * .5)}${plug(X + 8, 46)}${last ? '' : cable(X + 8, 100, X, H, 7, 4.4 + i * .3) + plug(X + 8, 100)}
    <rect x="645.500" y="11.500" width="194" height="127" rx="4" fill="#F4F1EA" stroke="#111"/><g transform="translate(646 12)" class="a">${p.art}</g>
    ${line('M645.500 114.500H839.500')}<text x="655" y="130.500" class="t" style="font-size:11px">${no} ${p.name}</text><path d="M801 121v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11" stroke="#111"/>`);
});
// GitHub's own page colours, so the drawings have no visible edge. [background, text, muted]
const THEMES = { light: ['#ffffff', '#1f2328', '#59636e'], dark: ['#0d1117', '#f0f6fc', '#9198a1'] };
for (const [t, [bg, ink, soft]] of Object.entries(THEMES)) for (const [k, v] of Object.entries(files))
  writeFileSync(`${DIR}rack/${k}-${t}.svg`, v.replace(/#F4F1EA/g, bg).replace(/#111\b/g, ink).replace(/#5b574e/g, soft));

// One long line on purpose: any space between the images would show as a gap in the rack.
const img = (f, alt, w, url) => { const t = `<picture><source media="(prefers-color-scheme: dark)" srcset="rack/${f}-dark.svg"><img src="rack/${f}-light.svg" width="${w}" align="top" alt="${esc(alt).replace(/"/g, '&quot;')}"></picture>`; return url ? `<a href="${url}">${t}</a>` : t; };
writeFileSync(DIR + 'README.md', `<p>${img('header', 'Oleh. Mac menu bar apps and a pop-up card designer.', '100%')}${APPS.map(p => img(p.file, `${p.name}, ${p.meta}. ${p.lines.join(' ')}`, '100%', p.url)).join('')}</p>
`);
