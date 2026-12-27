// Draws the profile rack. Edit the lists below, then: node build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const DIR = fileURLToPath(new URL('.', import.meta.url)), GH = 'https://github.com/not-oleh/';

const PAD = 'M22 34C28 18 44 16 52 20H78C86 16 102 18 108 34L116 70C118 84 104 88 97 78L88 66H42L33 78C26 88 12 84 14 70Z';   // game controller outline
const pad = (inner = '') => `<path d="${PAD}"/><path d="M52 20H78V38H52z" stroke-width="1"/><circle cx="50" cy="52" r="6"/><circle cx="80" cy="52" r="6"/>${inner}`;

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
  { file: 'gusset', url: 'https://not-oleh.github.io/gusset/', name: 'Gusset', meta: 'Web · Free', lines: ['Design a pop-up card, fold it on screen, then print', 'the pattern and cut it out.'],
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

const REPOS = [
  { repo: 'swiss-weather-bar', name: 'Swiss Weather Bar', lines: ['The forecast for any Swiss', 'postcode, in the menu bar'],
    art: `<g class="spin" style="transform-origin:46px 42px"><path d="M46 14V22M46 62V70M18 42H26M66 42H74M26 22L32 28M60 56L66 62M66 22L60 28M32 56L26 62" class="o"/></g><circle cx="46" cy="42" r="13" class="of"/><path d="M50 72a13 13 0 0 1 1-26 19 19 0 0 1 36-2 14 14 0 0 1 4 28z" fill="#F4F1EA"/><path d="M58 80V88M72 80V88M86 80V88" class="rain"/>`,
    css: `.spin{animation:s 24s linear infinite}@keyframes s{to{transform:rotate(360deg)}}.rain{animation:r 1.200s linear infinite}@keyframes r{0%{transform:translateY(-4px);opacity:0}40%{opacity:1}100%{transform:translateY(8px);opacity:0}}` },
  { repo: 'takt', name: 'Takt', lines: ['The next tram you can still', 'catch, as a departure board'],
    art: `<rect x="4" y="16" width="122" height="66" rx="3" class="f"/><g class="led"><text x="12" y="35">46 Rütihof  6'</text><text x="12" y="53">13 Albisg.  9'</text><text x="12" y="71" class="now">LEAVE NOW!</text></g>`,
    css: `.led text{font:600 11.500px ui-monospace,Menlo,Consolas,monospace;fill:#FF4D00;stroke:none;white-space:pre}.now{animation:n 1.600s steps(1) infinite}@keyframes n{60%{opacity:0}}` },
  { repo: 'ThronefallMP', name: 'Thronefall MP', lines: ['Multiplayer mod for', 'Thronefall. A prototype'],
    art: `<path d="M6 76V46H12V52H18V46H24V52H30V46H36V76ZM17 76V66H25V76M94 76V46H100V52H106V46H112V52H118V46H124V76ZM105 76V66H113V76"/><path d="M21 46V28L33 33L21 38M109 46V28L97 33L109 38" class="o"/><path d="M42 58H88M42 68H88" stroke-width="1" stroke-dasharray="2 4"/><circle cx="42" cy="58" r="3.500" class="of go"/><circle cx="88" cy="68" r="3.500" class="f bk"/>`,
    css: `.go{animation:g 1.800s ease-in-out infinite}.bk{animation:k 1.800s .6s ease-in-out infinite}@keyframes g{to{transform:translateX(46px)}}@keyframes k{to{transform:translateX(-46px)}}` },
  { repo: 'dualsense-battery-menu-bar', name: 'DualSense Battery', lines: ['Your PS5 controller\u2019s charge,', 'in the menu bar'],
    art: pad(`<rect x="55" y="23" width="18" height="12" class="of lvl" style="transform-origin:55px 0"/>`), css: `.lvl{animation:l 5s steps(4) infinite alternate}@keyframes l{from{transform:scaleX(.25)}}` },
  { repo: 'deadcells-dualsense-haptics', name: 'Dead Cells Haptics', lines: ['218 weapon and skill patterns', 'you feel in the controller'],
    art: `<g class="buzz">${pad()}</g><path d="M8 40a24 24 0 0 0 0 28M2 34a36 36 0 0 0 0 40" class="o l"/><path d="M122 40a24 24 0 0 1 0 28M128 34a36 36 0 0 1 0 40" class="o rr"/>`,
    css: `.buzz{animation:z 2s linear infinite}@keyframes z{0%,30%,50%,80%,100%{transform:none}5%,15%,25%,55%,65%,75%{transform:translateX(-1px)}10%,20%,60%,70%{transform:translateX(1px)}}.l{animation:q 2s steps(1) infinite}.rr{animation:q 2s 1s steps(1) infinite}@keyframes q{0%{opacity:1}32%{opacity:.15}}` },
  { repo: 'orrery', url: 'https://not-oleh.github.io/orrery/', name: 'Orrery', lines: ['Play as a small planet, alone', 'or in co-op. In the browser'],
    art: `<g transform="translate(65 50)"><circle r="8" class="of"/><circle r="20" stroke-width="1"/><circle r="33" stroke-width="1"/><circle r="46" stroke-width="1" stroke-dasharray="2 4"/><g class="p1"><circle cx="20" r="3.500" class="f"/></g><g class="p2"><circle cx="33" r="5.500" class="f"/><circle cx="42" r="1.800" class="of"/></g><g class="p3"><circle cx="46" r="3" class="f"/></g></g>`,
    css: `.p1{animation:o 5s linear infinite}.p2{transform:rotate(130deg);animation:o2 11s linear infinite}.p3{transform:rotate(250deg);animation:o3 19s linear infinite}@keyframes o{to{transform:rotate(360deg)}}@keyframes o2{to{transform:rotate(490deg)}}@keyframes o3{to{transform:rotate(610deg)}}` },
  { repo: 'dualsense-music', name: 'DualSense Music', lines: ['Feel music through your hands.', 'For blind and Deaf listeners'],
    art: `<g transform="translate(0 14)">${pad()}</g>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${37 + i * 7} 26V6" class="${i < 4 ? 'o ' : ''}eq" stroke-width="3" style="transform-origin:0 26px;animation-delay:-${(i * 37 % 10) / 10}s;animation-duration:${.7 + i % 3 * .2}s"/>`).join(''),
    css: `.eq{transform:scaleY(.6);animation:e 1s ease-in-out infinite alternate}@keyframes e{from{transform:scaleY(.2)}to{transform:none}}` },
  { repo: 'beat-the-ai-epigrapher', url: 'https://not-oleh.github.io/beat-the-ai-epigrapher/', name: 'Beat the AI Epigrapher', lines: ['Fill the gap in a real Roman', 'inscription. Daily puzzle'],
    art: `<path d="M12 10H118V90H96L90 84L82 90H12Z" stroke-width="2"/><g class="in"><text x="22" y="34">SENATVS</text><text x="22" y="56">PO</text><text x="74" y="56">VS</text><text x="22" y="78">ROMANVS</text></g><rect x="47" y="43" width="25" height="17" class="o"/><g class="in"><text x="49" y="55" class="gap" style="fill:#FF4D00;font-size:10.5px">PVL</text></g>`,
    css: `.in text{font:600 13px Georgia,"Times New Roman",serif;fill:#111;stroke:none}.gap{animation:h 5s steps(1) infinite}@keyframes h{0%{opacity:0}45%{opacity:1}}` },
];

const CSS = `text{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;fill:#111}.m{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:12px;fill:#5b574e}
.a{fill:none;stroke:#111;stroke-width:1.500}.o{stroke:#FF4D00}.of{fill:#FF4D00;stroke:none}.f{fill:#111;stroke:none}.p{stroke:#F4F1EA}.t{font:600 9.500px ui-monospace,Menlo,Consolas,monospace;stroke:none}
.flow{stroke-dasharray:4 3;animation:fl 1s linear infinite}@keyframes fl{from{stroke-dashoffset:7}}.st{display:none}`;
const CALM = `@media (prefers-reduced-motion:reduce){*{animation:none!important}.mv{display:none}.st{display:inline}}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><style>${CSS}${css}${CALM}</style><rect width="${w}" height="${h}" fill="#F4F1EA"/>${body}</svg>\n`;
const line = d => `<path d="${d}" fill="none" stroke="#111"/>`;
const screws = (x, h) => [14, h - 14].map(y => `<circle cx="${x}" cy="${y}" r="4.500" fill="none" stroke="#111"/><path d="M${x - 3} ${y + 3}l6-6" stroke="#111"/>`).join('');
const jack = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#F4F1EA" stroke="#111"/><circle cx="${x}" cy="${y}" r="7" fill="#111"/>`;
/* Cable from (x1,y1) to (x2,y2). It leaves and arrives vertically, so pieces in separate
   images meet at the seam. Only the control points sway, never the ends. */
const cable = (x1, y1, x2, y2, sway, dur) => {
  const h = Math.abs(y2 - y1) * .6 + 8, d = s => `M${x1} ${y1}C${x1 + s} ${y1 + h} ${x2 + s} ${y2 - h} ${x2} ${y2}`;
  const one = (stroke, w) => `<path class="st" d="${d(0)}" fill="none" stroke="${stroke}" stroke-width="${w}"/><path class="mv" d="${d(-sway)}" fill="none" stroke="${stroke}" stroke-width="${w}"><animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${[d(-sway), d(sway), d(-sway)].join(';')}"/></path>`;
  return one('#111', 7) + one('#FF4D00', 5);
};
const plug = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="#FF4D00"/>`;

const W = 840, X = 582;                 // X: where the cable crosses from one image to the next
const files = {};
files['header'] = svg(W, 132, 'Oleh. Mac menu bar apps, controller hacks and browser toys.', '', `${line(`M.5 132V.5H${W - .5}V132`)}${screws(18, 132)}${screws(W - 18, 132)}
  <text x="44" y="88" font-size="84" font-weight="700" letter-spacing="-4.500">Oleh</text><text x="250" y="62" font-size="19">Mac menu bar apps, controller</text><text x="250" y="87" font-size="19">hacks and browser toys.</text>
  ${jack(X + 8, 48)}${cable(X + 8, 48, X, 132, 9, 4.2)}${plug(X + 8, 48)}
  <g class="a">${Array.from({ length: 21 }, (_, i) => `<path d="M${628 + i * 8.500} ${i % 5 ? 44 : 36}V60" stroke-width="1"/>`).join('')}<path d="M628 32V64" class="o scan" stroke-width="3"/></g><text x="628" y="86" class="m">MADE IN SWITZERLAND</text>`
).replace(CALM, `.scan{animation:sc 7s ease-in-out infinite alternate}@keyframes sc{to{transform:translateX(170px)}}${CALM}`);
APPS.forEach((p, i) => {
  const H = 150, last = i === APPS.length - 1, no = String(i + 1).padStart(2, '0');
  files[p.file] = svg(W, H, `${p.name}, ${p.meta}. ${p.lines.join(' ')}`, p.css, `${line(`M.5 ${H}V.5H${W - .5}V${H}`)}${screws(18, H)}${screws(W - 18, H)}
    <text x="44" y="50" font-size="34" font-weight="700" letter-spacing="-1.500">${no}</text>
    <text x="112" y="49" font-size="29" font-weight="700" letter-spacing="-.8">${p.name}</text><circle cx="117" cy="68" r="4" fill="#FF4D00" stroke="#111"/><text x="129" y="72" class="m">${esc(p.meta)}</text>
    ${p.lines.map((l, n) => `<text x="112" y="${100 + n * 21}" font-size="16">${esc(l)}</text>`).join('')}
    ${jack(X + 8, 46)}${last ? '' : jack(X + 8, 100)}${cable(X, 0, X + 8, 46, 7, 3.6 + i * .5)}${plug(X + 8, 46)}${last ? '' : cable(X + 8, 100, X, H, 7, 4.4 + i * .3) + plug(X + 8, 100)}
    <rect x="612.500" y="11.500" width="194" height="127" rx="4" fill="#F4F1EA" stroke="#111"/><g transform="translate(613 12)" class="a">${p.art}</g>
    ${line('M612.500 114.500H806.500')}<text x="622" y="130.500" class="t" style="font-size:11px">${no} ${p.name}</text><path d="M768 121v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11m4-11v11" stroke="#111"/>`);
});
REPOS.forEach((p, i) => {
  const w = W / 2, H = 124, left = i % 2 === 0, bottom = i >= REPOS.length - 2;
  files[p.repo] = svg(w, H, `${p.name}. ${p.lines.join(' ')}`, p.css, `${line(left ? `M.5 ${H}V.5H${w}` : `M0 .5H${w - .5}V${H}M.5 0V${H}`)}${bottom ? line(`M0 ${H - .5}H${w}`) : ''}
    <text x="22" y="42" font-size="21" font-weight="700" letter-spacing="-.5">${esc(p.name)}</text>${p.lines.map((l, n) => `<text x="22" y="${69 + n * 20}" font-size="15">${esc(l)}</text>`).join('')}
    <g transform="translate(272 12)" class="a">${p.art}</g>`);
});
for (const [k, v] of Object.entries(files)) writeFileSync(`${DIR}rack/${k}.svg`, v);

// One long line on purpose: any space between the images would show as a gap in the rack.
const img = (f, alt, w, url) => { const t = `<img src="rack/${f}.svg" width="${w}" align="top" alt="${esc(alt).replace(/"/g, '&quot;')}">`; return url ? `<a href="${url}">${t}</a>` : t; };
writeFileSync(DIR + 'README.md', `<p>${img('header', 'Oleh. Mac menu bar apps, controller hacks and browser toys.', '100%')}${APPS.map(p => img(p.file, `${p.name}, ${p.meta}. ${p.lines.join(' ')}`, '100%', p.url)).join('')}${REPOS.map(p => img(p.repo, `${p.name}. ${p.lines.join(' ')}`, '50%', p.url ?? GH + p.repo)).join('')}</p>

Design skills for Claude Code: [bauhaus](${GH}bauhaus), [neubrutalism](${GH}neubrutalism) and [editorial-broadsheet](${GH}editorial-broadsheet).
`);
