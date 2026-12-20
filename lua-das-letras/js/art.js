// Ilustrações originais em SVG: heroína, mascote, criaturas das cartas e mapa.
// Inspiradas no folclore japonês, sem personagens de nenhuma marca.

export const OUTFITS = [
  { name: 'Rosa cerejeira', main: '#f48fb1', dark: '#c2185b', light: '#fde2ec' },
  { name: 'Lilás do luar', main: '#b39ddb', dark: '#6a4fb3', light: '#ede7f6' },
  { name: 'Azul da noite', main: '#81c4ef', dark: '#2a6fb0', light: '#e1f2fc' },
];

const eyes = (x1, x2, y, r = 5) =>
  `<g fill="#2b2140"><ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * 1.25}"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * 1.25}"/></g>` +
  `<g fill="#fff"><circle cx="${x1 + r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.38}"/><circle cx="${x2 + r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.38}"/></g>`;
const blush = (x1, x2, y) => `<g fill="#ff8fab" opacity=".55"><ellipse cx="${x1}" cy="${y}" rx="7" ry="4"/><ellipse cx="${x2}" cy="${y}" rx="7" ry="4"/></g>`;

// Heroína: guardiã loira de óculos verdes, com broche de lua crescente, capa de estrelas e rabo de cavalo lateral.
export function heroine(o = OUTFITS[0], size = 160) {
  return `<svg viewBox="0 0 200 240" width="${size}" height="${size * 1.2}" role="img" aria-label="Guardiã da Lua Crescente">
  <path d="M60 120 Q40 200 30 228 L170 228 Q160 200 140 120Z" fill="${o.dark}" opacity=".9"/>
  <g fill="#ffe9a8"><circle cx="52" cy="200" r="3"/><circle cx="150" cy="190" r="2.5"/><circle cx="70" cy="170" r="2"/><circle cx="140" cy="214" r="2"/></g>
  <path d="M70 130 Q100 122 130 130 L148 220 Q100 232 52 220Z" fill="${o.main}"/>
  <path d="M52 220 Q100 232 148 220 L152 228 Q100 240 48 228Z" fill="${o.light}"/>
  <path d="M80 132 L100 150 L120 132 Q100 126 80 132Z" fill="${o.light}"/>
  <circle cx="100" cy="152" r="9" fill="#ffd66b" stroke="#e0a526" stroke-width="2"/>
  <path d="M101 145 A7 7 0 1 0 101 159 A9 9 0 0 1 101 145Z" fill="#fff6d0"/>
  <rect x="84" y="220" width="10" height="16" rx="4" fill="#ffe0c7"/><rect x="106" y="220" width="10" height="16" rx="4" fill="#ffe0c7"/>
  <path d="M150 70 Q190 90 176 150 Q170 120 152 108Z" fill="#f2c94c" stroke="#d9a62e" stroke-width="2"/>
  <circle cx="100" cy="82" r="48" fill="#f2c94c" stroke="#d9a62e" stroke-width="2"/>
  <ellipse cx="100" cy="92" rx="38" ry="36" fill="#ffe0c7"/>
  <path d="M58 86 Q62 40 100 36 Q140 38 144 84 Q128 60 104 58 Q86 72 60 88Z" fill="#f2c94c"/>
  <path d="M78 52 Q92 46 104 58 M112 50 Q126 52 136 66" stroke="#d9a62e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M146 60 A10 10 0 1 0 146 80 A13 13 0 0 1 146 60Z" fill="#e8578a"/>
  ${eyes(85, 115, 96, 6)}${blush(74, 126, 112)}
  <g fill="rgba(200,240,210,.18)" stroke="#2e9e5b" stroke-width="3.5"><rect x="70" y="84" width="28" height="24" rx="9"/><rect x="102" y="84" width="28" height="24" rx="9"/></g>
  <path d="M98 93 Q100 90 102 93 M70 92 L62 90 M130 92 L138 90" stroke="#2e9e5b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M94 114 Q100 119 106 114" stroke="#b2496b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M60 140 Q50 170 58 190" stroke="${o.main}" stroke-width="12" stroke-linecap="round" fill="none"/>
  <path d="M140 140 Q152 160 160 150" stroke="${o.main}" stroke-width="12" stroke-linecap="round" fill="none"/>
  <circle cx="58" cy="192" r="7" fill="#ffe0c7"/><circle cx="162" cy="148" r="7" fill="#ffe0c7"/>
</svg>`;
}

// Faísca: raposinha mascote com a cauda que brilha como lanterna.
export function faisca(size = 120) {
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Faísca, a raposinha">
  <defs><radialGradient id="fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffb74d" stop-opacity="0"/></radialGradient></defs>
  <circle cx="160" cy="120" r="40" fill="url(#fg)"/>
  <path d="M120 150 Q170 160 168 110 Q180 130 175 150 Q160 178 120 168Z" fill="#ff9e40"/>
  <path d="M166 112 Q176 126 172 146 Q162 130 166 112Z" fill="#fff6d6"/>
  <ellipse cx="100" cy="148" rx="36" ry="30" fill="#ff9e40"/>
  <ellipse cx="100" cy="156" rx="20" ry="18" fill="#fff6e6"/>
  <path d="M60 70 L70 30 L92 62Z M140 70 L130 30 L108 62Z" fill="#ff9e40"/>
  <path d="M66 62 L72 40 L84 60Z M134 62 L128 40 L116 60Z" fill="#ffd1dc"/>
  <ellipse cx="100" cy="92" rx="44" ry="38" fill="#ff9e40"/>
  <ellipse cx="100" cy="112" rx="20" ry="13" fill="#fff6e6"/>
  ${eyes(84, 116, 92, 5)}${blush(72, 128, 106)}
  <ellipse cx="100" cy="108" rx="5" ry="3.5" fill="#2b2140"/>
  <path d="M100 58 A9 9 0 1 0 100 76 A12 12 0 0 1 100 58Z" fill="#fff3b0"/>
</svg>`;
}

// ---------- criaturas das cartas ----------
const C = {
  raposa: () => `
    <path d="M130 140 Q175 120 170 70 Q188 110 172 140 Q156 166 128 160Z" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
    <path d="M140 140 Q180 140 186 100 Q192 140 168 156Z" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
    <ellipse cx="100" cy="140" rx="34" ry="30" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
    <path d="M62 66 L70 26 L92 58Z M138 66 L130 26 L108 58Z" fill="#f7f5ff"/>
    <path d="M68 58 L73 38 L84 56Z M132 58 L127 38 L116 56Z" fill="#c9b8ff"/>
    <ellipse cx="100" cy="86" rx="42" ry="36" fill="#fff" stroke="#c9b8ff" stroke-width="3"/>
    ${eyes(84, 116, 86, 5)}${blush(72, 128, 100)}
    <ellipse cx="100" cy="102" rx="4.5" ry="3" fill="#2b2140"/>
    <path d="M78 64 Q86 58 92 66 M108 66 Q114 58 122 64" stroke="#e05286" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M104 40 A10 10 0 1 0 104 60 A13 13 0 0 1 104 40Z" fill="#ffd66b"/>`,
  carpa: () => `
    <path d="M40 110 Q100 50 150 100 Q100 150 40 110Z" fill="#fff4ea"/>
    <path d="M150 100 L186 76 Q176 100 186 126Z" fill="#ff7043"/>
    <path d="M70 84 Q90 76 104 88 Q92 100 70 96Z" fill="#ff7043"/><path d="M110 112 Q124 104 136 112 Q126 124 110 120Z" fill="#ff7043"/>
    <path d="M92 124 Q100 140 116 136" stroke="#ff7043" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${eyes(62, 62, 100, 5)}
    <path d="M44 112 Q52 116 56 112" stroke="#b2496b" stroke-width="2" fill="none"/>
    <g fill="#9fd4ff" opacity=".7"><circle cx="40" cy="70" r="6"/><circle cx="30" cy="52" r="4"/><circle cx="160" cy="150" r="5"/></g>`,
  kodama: () => `
    <path d="M60 170 Q56 100 80 70 Q100 50 120 70 Q144 100 140 170Z" fill="#f2f7ee"/>
    <circle cx="86" cy="106" r="7" fill="#2b2140"/><circle cx="114" cy="106" r="7" fill="#2b2140"/>
    <ellipse cx="100" cy="132" rx="5" ry="7" fill="#2b2140"/>
    <path d="M100 52 Q96 34 110 26 Q112 44 100 52Z" fill="#7cc47f"/>
    <g fill="#c8f0c0" opacity=".8"><circle cx="40" cy="60" r="4"/><circle cx="160" cy="70" r="5"/><circle cx="150" cy="40" r="3"/><circle cx="36" cy="120" r="3"/></g>`,
  tartaruga: () => `
    <ellipse cx="100" cy="122" rx="62" ry="40" fill="#5bbf9f"/>
    <path d="M56 112 Q100 62 144 112Z" fill="#3e9e80"/>
    <g fill="#ffc1d6"><circle cx="100" cy="96" r="9"/><circle cx="84" cy="104" r="6"/><circle cx="116" cy="104" r="6"/></g><circle cx="100" cy="96" r="3.5" fill="#ff7fa6"/>
    <circle cx="160" cy="112" r="22" fill="#a7e3c8"/>${eyes(154, 168, 108, 3.5)}
    <path d="M156 120 Q161 124 166 120" stroke="#2b2140" stroke-width="2" fill="none"/>
    <g fill="#a7e3c8"><ellipse cx="62" cy="152" rx="14" ry="9"/><ellipse cx="136" cy="156" rx="14" ry="9"/></g>`,
  coruja: () => `
    <ellipse cx="100" cy="118" rx="52" ry="58" fill="#8d6e9e"/>
    <ellipse cx="100" cy="134" rx="32" ry="36" fill="#e9dcf2"/>
    <path d="M52 78 L60 48 L80 70Z M148 78 L140 48 L120 70Z" fill="#8d6e9e"/>
    <circle cx="80" cy="92" r="18" fill="#fff"/><circle cx="120" cy="92" r="18" fill="#fff"/>
    ${eyes(80, 120, 92, 8)}
    <path d="M94 108 L100 118 L106 108Z" fill="#ffb74d"/>
    <rect x="146" y="126" width="26" height="36" rx="10" fill="#ff8a65"/><rect x="152" y="120" width="14" height="6" fill="#5d4037"/>
    <rect x="150" y="136" width="18" height="14" rx="5" fill="#ffe082"/>`,
  gato: () => `
    <rect x="58" y="110" width="84" height="66" rx="30" fill="#fffaf2"/>
    <path d="M58 70 L64 36 L86 58Z M142 70 L136 36 L114 58Z" fill="#fffaf2"/>
    <path d="M64 60 L68 44 L80 58Z" fill="#ffb3c6"/>
    <circle cx="100" cy="84" r="44" fill="#fffaf2"/>
    <path d="M118 52 Q136 44 140 60 Q128 58 118 52Z" fill="#ffa94d"/><path d="M66 100 Q60 86 70 80 Q76 92 66 100Z" fill="#555"/>
    ${eyes(84, 116, 84, 5)}${blush(72, 128, 98)}
    <path d="M94 98 Q100 104 106 98" stroke="#2b2140" stroke-width="2.5" fill="none"/>
    <path d="M142 120 Q166 106 160 70" stroke="#fffaf2" stroke-width="20" stroke-linecap="round" fill="none"/>
    <circle cx="160" cy="66" r="13" fill="#fffaf2" stroke="#e8d9c4" stroke-width="2"/>
    <path d="M70 128 Q100 140 130 128" stroke="#e53935" stroke-width="7" fill="none"/>
    <circle cx="100" cy="140" r="8" fill="#ffd54f" stroke="#e0a526" stroke-width="2"/>
    <ellipse cx="100" cy="164" rx="22" ry="12" fill="#ffd54f"/>`,
  guaxinim: () => `
    <ellipse cx="100" cy="140" rx="46" ry="38" fill="#a1887f"/>
    <ellipse cx="100" cy="148" rx="28" ry="24" fill="#efe1d6"/>
    <circle cx="66" cy="58" r="14" fill="#795548"/><circle cx="134" cy="58" r="14" fill="#795548"/>
    <circle cx="100" cy="88" r="44" fill="#a1887f"/>
    <path d="M62 94 Q80 76 96 92 Q80 108 62 94Z M138 94 Q120 76 104 92 Q120 108 138 94Z" fill="#5d4037"/>
    ${eyes(82, 118, 92, 4.5)}
    <ellipse cx="100" cy="108" rx="5" ry="3.5" fill="#2b2140"/>
    <path d="M100 44 Q86 28 96 16 Q114 22 100 44Z" fill="#7cc47f"/><path d="M100 44 L97 20" stroke="#4e8f52" stroke-width="2"/>`,
  dragao: () => `
    <path d="M30 140 Q60 90 100 120 Q140 150 170 100" stroke="#7fd3e6" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M30 140 Q60 90 100 120 Q140 150 170 100" stroke="#d6f4fa" stroke-width="10" stroke-linecap="round" fill="none" stroke-dasharray="2 14"/>
    <circle cx="164" cy="84" r="26" fill="#7fd3e6"/>
    <path d="M150 62 Q144 40 156 34 M176 62 Q184 42 176 32" stroke="#ffd66b" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${eyes(156, 174, 82, 4)}
    <path d="M186 92 Q196 96 192 106" stroke="#7fd3e6" stroke-width="4" fill="none"/>
    <g fill="#fff"><ellipse cx="50" cy="60" rx="26" ry="12"/><ellipse cx="70" cy="54" rx="18" ry="12"/><ellipse cx="120" cy="176" rx="30" ry="10"/></g>`,
  grou: () => `
    <path d="M60 120 Q100 70 150 110 Q110 150 60 120Z" fill="#fff"/>
    <path d="M70 110 Q30 80 20 40 Q60 70 100 96Z" fill="#f2f2f2"/>
    <path d="M60 118 L30 130 L50 112Z" fill="#2b2140"/>
    <path d="M140 108 Q150 70 140 50" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="140" cy="46" r="12" fill="#fff"/><circle cx="140" cy="38" r="5" fill="#e53935"/>
    <circle cx="144" cy="46" r="2.5" fill="#2b2140"/>
    <path d="M150 48 L170 52 L150 52Z" fill="#ffb74d"/>
    <path d="M98 136 L94 178 M108 136 L112 178" stroke="#2b2140" stroke-width="3"/>
    <g fill="#e3f2fd" opacity=".8"><ellipse cx="60" cy="170" rx="40" ry="8"/><ellipse cx="150" cy="160" rx="30" ry="6"/></g>`,
  coelho: () => `
    <circle cx="100" cy="100" r="80" fill="#fff6c7" opacity=".6"/>
    <path d="M80 70 Q70 20 86 18 Q98 30 92 72Z M120 70 Q130 20 114 18 Q102 30 108 72Z" fill="#fff"/>
    <path d="M84 64 Q78 34 86 28 Q92 40 90 64Z M116 64 Q122 34 114 28 Q108 40 110 64Z" fill="#ffc1d6"/>
    <ellipse cx="100" cy="146" rx="40" ry="32" fill="#fff"/>
    <circle cx="100" cy="98" r="36" fill="#fff"/>
    ${eyes(86, 114, 98, 4.5)}${blush(76, 124, 110)}
    <path d="M96 110 Q100 114 104 110" stroke="#2b2140" stroke-width="2" fill="none"/>
    <ellipse cx="146" cy="166" rx="22" ry="10" fill="#bcaaa4"/>
    <g fill="#fff" stroke="#eee"><circle cx="140" cy="156" r="8"/><circle cx="154" cy="156" r="8"/><circle cx="147" cy="146" r="8"/></g>`,
  mochi: () => `
    <ellipse cx="100" cy="150" rx="60" ry="14" fill="#000" opacity=".08"/>
    <path d="M44 140 Q40 84 100 80 Q160 84 156 140 Q156 156 100 156 Q44 156 44 140Z" fill="#fff" stroke="#f3c6d6" stroke-width="3"/>
    <path d="M60 96 Q100 70 140 96 Q120 88 100 90 Q80 88 60 96Z" fill="#ffd6e4"/>
    ${eyes(84, 116, 118, 5)}${blush(70, 130, 130)}
    <path d="M94 132 Q100 138 106 132" stroke="#2b2140" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M100 78 Q96 60 108 52 Q112 68 100 78Z" fill="#7cc47f"/>`,
  kappa: () => `
    <ellipse cx="100" cy="146" rx="42" ry="34" fill="#7fcf8a"/>
    <ellipse cx="100" cy="150" rx="26" ry="22" fill="#e9f7cf"/>
    <circle cx="100" cy="92" r="42" fill="#8fd99a"/>
    <ellipse cx="100" cy="56" rx="26" ry="8" fill="#cfefff" stroke="#6fb3d9" stroke-width="3"/>
    <path d="M62 64 Q60 52 72 50 M138 64 Q140 52 128 50" stroke="#4e9a5c" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eyes(84, 116, 92, 5)}${blush(72, 128, 106)}
    <path d="M88 108 Q100 118 112 108 Q100 112 88 108Z" fill="#f5b041"/>
    <ellipse cx="150" cy="150" rx="18" ry="10" fill="#2e86c1" opacity=".5"/>`,
  baku: () => `
    <ellipse cx="104" cy="132" rx="56" ry="38" fill="#b7a7e0"/>
    <path d="M60 118 Q30 110 30 134 Q34 150 48 140" stroke="#b7a7e0" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="72" cy="104" r="32" fill="#c9bcef"/>
    <ellipse cx="62" cy="80" rx="10" ry="14" fill="#a493d6"/>
    ${eyes(66, 86, 102, 4)}
    <g fill="#8f7cc7"><rect x="70" y="160" width="14" height="18" rx="6"/><rect x="128" y="160" width="14" height="18" rx="6"/></g>
    <g fill="#fff3b0"><circle cx="150" cy="70" r="6"/><circle cx="168" cy="52" r="4"/><path d="M134 46 A8 8 0 1 0 134 62 A11 11 0 0 1 134 46Z"/></g>`,
  shisa: () => `
    <ellipse cx="100" cy="146" rx="44" ry="32" fill="#f0a35e"/>
    <circle cx="100" cy="94" r="50" fill="#e07b39"/>
    <g fill="#e07b39">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<circle cx="${100 + 52 * Math.cos(k * 0.785)}" cy="${94 + 52 * Math.sin(k * 0.785)}" r="14"/>`).join('')}</g>
    <circle cx="100" cy="98" r="36" fill="#f7c58a"/>
    ${eyes(86, 114, 92, 5)}
    <ellipse cx="100" cy="106" rx="7" ry="5" fill="#2b2140"/>
    <path d="M86 116 Q100 126 114 116" stroke="#2b2140" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="140" r="9" fill="#ffd54f" stroke="#e0a526" stroke-width="2"/>`,
  daruma: () => `
    <ellipse cx="100" cy="112" rx="58" ry="66" fill="#e53935"/>
    <ellipse cx="100" cy="92" rx="36" ry="32" fill="#fff6ea"/>
    <circle cx="86" cy="90" r="8" fill="#2b2140"/><circle cx="114" cy="90" r="8" fill="#fff" stroke="#2b2140" stroke-width="2.5"/>
    <path d="M74 76 Q86 70 96 78 M104 78 Q114 70 126 76" stroke="#2b2140" stroke-width="3" fill="none"/>
    <path d="M90 108 Q100 114 110 108" stroke="#2b2140" stroke-width="2.5" fill="none"/>
    <path d="M70 140 Q100 156 130 140" stroke="#ffd54f" stroke-width="6" fill="none"/>`,
  peixedoce: () => `
    <path d="M36 104 Q90 44 150 96 Q96 156 36 104Z" fill="#d99a4e" stroke="#a9692a" stroke-width="3"/>
    <path d="M150 96 L184 70 Q174 98 184 126Z" fill="#d99a4e" stroke="#a9692a" stroke-width="3"/>
    <g stroke="#b77a35" stroke-width="3" fill="none"><path d="M86 84 Q94 96 86 108"/><path d="M102 80 Q110 96 102 112"/><path d="M118 82 Q126 96 118 110"/></g>
    ${eyes(60, 60, 98, 5)}
    <path d="M44 108 Q50 112 56 108" stroke="#7a3f12" stroke-width="2" fill="none"/>`,
  sapo: () => `
    <ellipse cx="100" cy="140" rx="54" ry="36" fill="#6cc070"/>
    <circle cx="74" cy="90" r="20" fill="#6cc070"/><circle cx="126" cy="90" r="20" fill="#6cc070"/>
    <circle cx="74" cy="88" r="12" fill="#fff"/><circle cx="126" cy="88" r="12" fill="#fff"/>
    ${eyes(74, 126, 88, 5)}
    <ellipse cx="100" cy="148" rx="30" ry="18" fill="#e8f6c8"/>
    <path d="M78 120 Q100 134 122 120" stroke="#2b2140" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${blush(64, 136, 116)}
    <path d="M100 98 L108 70 L120 80Z" fill="#e53935"/><circle cx="104" cy="66" r="6" fill="#ffd54f"/>`,
  cervo: () => `
    <ellipse cx="100" cy="150" rx="40" ry="26" fill="#c98b56"/>
    <g fill="#fff3e0"><circle cx="88" cy="146" r="4"/><circle cx="108" cy="154" r="4"/><circle cx="116" cy="140" r="3"/></g>
    <path d="M76 48 L70 24 M70 34 L58 28 M124 48 L130 24 M130 34 L142 28" stroke="#8d5a2b" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="62" cy="76" rx="16" ry="9" fill="#c98b56" transform="rotate(-25 62 76)"/><ellipse cx="138" cy="76" rx="16" ry="9" fill="#c98b56" transform="rotate(25 138 76)"/>
    <ellipse cx="100" cy="96" rx="34" ry="38" fill="#d9a06b"/>
    <ellipse cx="100" cy="118" rx="18" ry="14" fill="#f5dcc0"/>
    ${eyes(86, 114, 92, 5)}
    <ellipse cx="100" cy="112" rx="6" ry="4" fill="#2b2140"/>`,
  macaco: () => `
    <ellipse cx="100" cy="150" rx="74" ry="22" fill="#9fd4ff" opacity=".8"/>
    <g fill="#fff" opacity=".7"><path d="M60 110 Q56 96 64 86 M140 110 Q144 96 136 86" stroke="#fff" stroke-width="4" fill="none"/></g>
    <circle cx="100" cy="112" r="44" fill="#b0a69e"/>
    <circle cx="58" cy="108" r="12" fill="#e8a3a3"/><circle cx="142" cy="108" r="12" fill="#e8a3a3"/>
    <ellipse cx="100" cy="118" rx="30" ry="28" fill="#f2a6a6"/>
    ${eyes(88, 112, 112, 4.5)}
    <path d="M92 130 Q100 136 108 130" stroke="#2b2140" stroke-width="2.5" fill="none"/>
    <path d="M70 78 Q100 60 130 78 L126 86 Q100 74 74 86Z" fill="#fff"/>
    <ellipse cx="100" cy="150" rx="74" ry="10" fill="#9fd4ff"/>`,
  vagalume: () => `
    <circle cx="100" cy="100" r="80" fill="#2b2a5e"/>
    <g fill="#fff59d" opacity=".7"><circle cx="50" cy="60" r="3"/><circle cx="150" cy="54" r="3"/><circle cx="160" cy="140" r="3"/><circle cx="40" cy="140" r="2"/></g>
    <circle cx="100" cy="132" r="28" fill="#fff59d" opacity=".5"/>
    <ellipse cx="100" cy="132" rx="18" ry="20" fill="#ffee58"/>
    <ellipse cx="100" cy="98" rx="22" ry="20" fill="#3e2c5a"/>
    <g fill="#c9e7ff" opacity=".85"><ellipse cx="72" cy="96" rx="20" ry="12" transform="rotate(-20 72 96)"/><ellipse cx="128" cy="96" rx="20" ry="12" transform="rotate(20 128 96)"/></g>
    <circle cx="100" cy="78" r="16" fill="#3e2c5a"/>
    <g fill="#fff"><circle cx="94" cy="76" r="4"/><circle cx="106" cy="76" r="4"/></g>
    <path d="M94 64 Q88 50 82 48 M106 64 Q112 50 118 48" stroke="#3e2c5a" stroke-width="3" fill="none"/>`,
  esquilo: () => `
    <path d="M40 120 Q100 70 160 120 Q130 150 100 146 Q70 150 40 120Z" fill="#c9965e"/>
    <path d="M150 124 Q190 100 186 60 Q200 100 176 134Z" fill="#b5834f"/>
    <circle cx="100" cy="98" r="34" fill="#d9a56b"/>
    <path d="M72 72 L76 52 L90 68Z M128 72 L124 52 L110 68Z" fill="#d9a56b"/>
    ${eyes(88, 112, 96, 7)}${blush(76, 124, 110)}
    <ellipse cx="100" cy="112" rx="4" ry="3" fill="#2b2140"/>`,
  libelula: () => `
    <rect x="96" y="70" width="8" height="100" rx="4" fill="#e53935"/>
    <g fill="#c9e7ff" opacity=".8"><ellipse cx="66" cy="84" rx="34" ry="10" transform="rotate(-10 66 84)"/><ellipse cx="134" cy="84" rx="34" ry="10" transform="rotate(10 134 84)"/><ellipse cx="70" cy="104" rx="30" ry="9" transform="rotate(10 70 104)"/><ellipse cx="130" cy="104" rx="30" ry="9" transform="rotate(-10 130 104)"/></g>
    <circle cx="100" cy="62" r="16" fill="#e53935"/>${eyes(93, 107, 60, 4)}`,
  cigarra: () => `
    <ellipse cx="100" cy="118" rx="30" ry="46" fill="#5d7a3a"/>
    <g fill="#e3f2fd" opacity=".75"><path d="M84 90 Q40 120 60 170 Q90 140 96 96Z"/><path d="M116 90 Q160 120 140 170 Q110 140 104 96Z"/></g>
    <circle cx="100" cy="76" r="22" fill="#6d8f45"/>${eyes(90, 110, 74, 4.5)}
    <g fill="#ffd54f"><path d="M150 50 q10 -8 20 0 M156 40 q10 -10 22 -2" stroke="#ffd54f" stroke-width="3" fill="none"/></g>`,
  arganaz: () => `
    <path d="M136 140 Q180 130 170 90 Q160 120 136 126Z" fill="#c8b6a6"/>
    <ellipse cx="100" cy="132" rx="44" ry="32" fill="#e0d2c4"/>
    <circle cx="72" cy="86" r="12" fill="#e0d2c4"/><circle cx="128" cy="86" r="12" fill="#e0d2c4"/>
    <circle cx="100" cy="104" r="32" fill="#efe3d6"/>
    <path d="M84 104 Q88 100 92 104 M108 104 Q112 100 116 104" stroke="#2b2140" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${blush(78, 122, 114)}<ellipse cx="100" cy="114" rx="3.5" ry="2.5" fill="#2b2140"/>
    <text x="140" y="70" font-size="20" fill="#7a6aa8" font-family="Fredoka">z z</text>`,
  martim: () => `
    <ellipse cx="100" cy="118" rx="40" ry="34" fill="#ff8a3d"/>
    <path d="M60 110 Q70 70 110 72 Q150 76 140 112Z" fill="#1e88e5"/>
    <path d="M130 100 L182 92 L132 112Z" fill="#2b2140"/>
    <circle cx="112" cy="96" r="7" fill="#fff"/><circle cx="114" cy="96" r="4" fill="#2b2140"/>
    <path d="M62 120 L30 140 L66 134Z" fill="#1565c0"/>
    <path d="M90 150 L88 168 M106 150 L108 168" stroke="#e53935" stroke-width="4"/>`,
  bambu: () => `
    <rect x="80" y="30" width="40" height="150" rx="12" fill="#8fd18f"/>
    <rect x="76" y="80" width="48" height="8" rx="4" fill="#5fae6b"/><rect x="76" y="140" width="48" height="8" rx="4" fill="#5fae6b"/>
    ${eyes(92, 108, 110, 4)}${blush(86, 114, 122)}
    <path d="M96 124 Q100 128 104 124" stroke="#2b2140" stroke-width="2" fill="none"/>
    <path d="M120 60 q40 -20 60 0 q-30 6 -60 0Z M80 50 q-40 -20 -56 2 q30 4 56 -2Z" fill="#7cc47f"/>`,
  princesa: () => `
    <circle cx="100" cy="100" r="78" fill="#fff6c7" opacity=".55"/>
    <rect x="84" y="60" width="32" height="130" rx="10" fill="#8fd18f"/>
    <rect x="80" y="120" width="40" height="7" rx="3" fill="#5fae6b"/>
    <circle cx="100" cy="96" r="20" fill="#ffe0c7"/>
    <path d="M80 92 Q82 70 100 70 Q118 70 120 92 Q110 80 100 82 Q90 80 80 92Z" fill="#2b2140"/>
    ${eyes(93, 107, 98, 3)}
    <path d="M100 52 A8 8 0 1 0 100 68 A11 11 0 0 1 100 52Z" fill="#ffd66b"/>`,
  salamandra: () => `
    <path d="M30 130 Q60 110 100 120 Q150 130 178 104 Q168 140 120 146 Q70 150 30 130Z" fill="#8d6e63"/>
    <g fill="#6d4c41"><circle cx="80" cy="128" r="5"/><circle cx="110" cy="132" r="4"/><circle cx="140" cy="126" r="5"/></g>
    <ellipse cx="56" cy="122" rx="30" ry="18" fill="#a1887f"/>
    <circle cx="44" cy="116" r="3" fill="#2b2140"/><circle cx="64" cy="116" r="3" fill="#2b2140"/>
    <path d="M40 128 Q54 134 70 128" stroke="#2b2140" stroke-width="2" fill="none"/>
    <path d="M70 140 L62 158 M130 144 L138 160" stroke="#8d6e63" stroke-width="8" stroke-linecap="round"/>`,
  serow: () => `
    <ellipse cx="100" cy="146" rx="44" ry="28" fill="#757575"/>
    <ellipse cx="100" cy="96" rx="32" ry="36" fill="#9e9e9e"/>
    <path d="M82 66 L78 44 M118 66 L122 44" stroke="#424242" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="66" cy="84" rx="12" ry="7" fill="#9e9e9e"/><ellipse cx="134" cy="84" rx="12" ry="7" fill="#9e9e9e"/>
    <ellipse cx="100" cy="116" rx="18" ry="13" fill="#e0e0e0"/>
    ${eyes(88, 112, 94, 4.5)}<ellipse cx="100" cy="112" rx="5" ry="3.5" fill="#2b2140"/>`,
  rouxinol: () => `
    <path d="M30 150 Q100 140 180 156" stroke="#8d6e63" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g fill="#ffb7cf"><circle cx="160" cy="140" r="8"/><circle cx="44" cy="140" r="7"/></g>
    <ellipse cx="100" cy="112" rx="38" ry="30" fill="#a5b65a"/>
    <path d="M66 112 L40 126 L70 122Z" fill="#7f8f3a"/>
    <circle cx="124" cy="92" r="20" fill="#b6c66a"/>
    <circle cx="130" cy="88" r="4" fill="#2b2140"/>
    <path d="M142 92 L156 96 L142 98Z" fill="#5d4037"/>
    <path d="M150 70 q8 -8 16 0 M156 60 q8 -10 18 -2" stroke="#7a6aa8" stroke-width="3" fill="none"/>`,
  polvo: () => `
    <g fill="#e57373">${[50, 72, 94, 116, 138].map((x, i) => `<path d="M${x + 6} 120 Q${x - 6 + i * 3} 160 ${x + 4 + (i % 2 ? 10 : -6)} 176" stroke="#e57373" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}</g>
    <ellipse cx="100" cy="92" rx="52" ry="48" fill="#ef8a80"/>
    <g fill="#ffd6d0"><circle cx="70" cy="70" r="6"/><circle cx="128" cy="66" r="5"/></g>
    ${eyes(84, 116, 100, 7)}${blush(70, 130, 114)}
    <ellipse cx="100" cy="122" rx="8" ry="6" fill="#c75b54"/>`,
  baiacu: () => `
    <circle cx="96" cy="102" r="60" fill="#ffe082"/>
    <g stroke="#e0a800" stroke-width="5" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<path d="M${96 + 60 * Math.cos(a)} ${102 + 60 * Math.sin(a)} l${12 * Math.cos(a)} ${12 * Math.sin(a)}"/>`; }).join('')}</g>
    <path d="M152 102 L184 80 L184 124Z" fill="#ffca28"/>
    <ellipse cx="96" cy="124" rx="40" ry="26" fill="#fff8e1"/>
    ${eyes(80, 112, 92, 8)}<circle cx="96" cy="118" r="6" fill="#e57373"/>`,
  caranguejo: () => `
    <g stroke="#e8743b" stroke-width="7" stroke-linecap="round" fill="none"><path d="M70 120 L24 92 L10 150"/><path d="M70 132 L30 150 L22 186"/><path d="M130 120 L176 92 L190 150"/><path d="M130 132 L170 150 L178 186"/><path d="M76 100 L50 60"/><path d="M124 100 L150 60"/></g>
    <g fill="#f08a4b"><circle cx="46" cy="52" r="14"/><circle cx="154" cy="52" r="14"/></g>
    <ellipse cx="100" cy="122" rx="44" ry="32" fill="#f08a4b"/>
    <g stroke="#7a3a1a" stroke-width="4"><path d="M88 96 L84 78 M112 96 L116 78"/></g>
    ${eyes(84, 116, 74, 6)}${blush(80, 120, 128)}`,
  aguaviva: () => `
    <g stroke="#ce93d8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85">${[70, 88, 106, 124].map((x, i) => `<path d="M${x + 4} 110 q${i % 2 ? 10 : -10} 20 0 40 q${i % 2 ? -10 : 10} 20 0 36"/>`).join('')}</g>
    <path d="M44 112 Q44 44 100 44 Q156 44 156 112 Q128 102 100 112 Q72 102 44 112Z" fill="#e1bee7" opacity=".95"/>
    <path d="M70 70 Q100 56 130 70" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
    ${eyes(84, 116, 88, 6)}${blush(74, 126, 100)}`,
  lula: () => `
    <circle cx="100" cy="100" r="80" fill="#14204a"/>
    <g fill="#4fc3f7">${[[40, 50], [160, 60], [150, 160], [46, 150], [100, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
    <path d="M100 30 L136 76 L64 76Z" fill="#90caf9"/>
    <ellipse cx="100" cy="100" rx="34" ry="38" fill="#90caf9"/>
    <g stroke="#90caf9" stroke-width="8" stroke-linecap="round">${[76, 90, 104, 118].map((x) => `<path d="M${x + 6} 130 L${x + 4} 168"/>`).join('')}</g>
    <g fill="#e1f5fe">${[[82, 118], [100, 124], [118, 118], [90, 72], [110, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
    ${eyes(86, 114, 100, 6)}`,
  lontra: () => `
    <ellipse cx="100" cy="150" rx="84" ry="14" fill="#4f86c6" opacity=".6"/>
    <ellipse cx="100" cy="126" rx="58" ry="28" fill="#8d6e63"/>
    <circle cx="56" cy="104" r="30" fill="#a1887f"/>
    <ellipse cx="50" cy="112" rx="16" ry="11" fill="#efe3d6"/>
    ${eyes(46, 66, 98, 5)}<ellipse cx="50" cy="108" rx="4" ry="3" fill="#2b2140"/>
    <ellipse cx="108" cy="104" rx="16" ry="10" fill="#8d6e63"/><circle cx="110" cy="98" r="9" fill="#e0e0e0"/>`,
  cavalomarinho: () => `
    <path d="M110 60 Q140 70 130 100 Q118 130 132 150 Q140 172 116 176 Q100 172 110 160" stroke="#ffb74d" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="104" cy="58" r="24" fill="#ffb74d"/>
    <path d="M86 62 L58 70 L60 58Z" fill="#ffb74d"/>
    <path d="M116 38 l6 -12 l6 12 l6 -10 l4 14" stroke="#ff9800" stroke-width="4" fill="none"/>
    ${eyes(100, 100, 54, 6).replace(/<ellipse cx="100" cy="54"[^>]*\/>/, '')}
    <ellipse cx="126" cy="120" rx="10" ry="16" fill="#ffe0b2"/>`,
  baleia: () => `
    <path d="M30 110 Q40 60 110 62 Q170 66 168 112 Q160 150 100 150 Q50 150 30 110Z" fill="#5c7cbc"/>
    <path d="M160 110 Q186 92 192 70 Q178 84 170 84 Q176 70 170 56 Q160 84 150 104Z" fill="#5c7cbc"/>
    <path d="M40 120 Q100 150 156 122 Q120 146 80 142Z" fill="#dfe8f7"/>
    <g stroke="#90caf9" stroke-width="4" stroke-linecap="round"><path d="M92 58 L86 34 M98 56 L100 30 M104 58 L114 36"/></g>
    ${eyes(64, 84, 104, 5)}${blush(56, 94, 118)}`,
  gaivota: () => `
    <path d="M100 104 Q60 70 20 88 Q60 96 84 120Z M100 104 Q140 70 180 88 Q140 96 116 120Z" fill="#eceff1"/>
    <ellipse cx="100" cy="118" rx="34" ry="24" fill="#fff"/>
    <circle cx="100" cy="88" r="20" fill="#fff"/>
    <path d="M100 92 L122 98 L100 102Z" fill="#ffb300"/>
    ${eyes(92, 108, 84, 4)}
    <g stroke="#90a4ae" stroke-width="4" fill="none"><path d="M30 88 Q50 80 64 92 M170 88 Q150 80 136 92"/></g>`,
  ermitao: () => `
    <path d="M70 124 Q60 60 110 56 Q160 60 150 120Z" fill="#f8bbd0"/>
    <path d="M86 112 Q90 80 112 78 Q134 82 132 108 Q120 92 108 96 Q96 100 100 112" stroke="#ec407a" stroke-width="5" fill="none"/>
    <ellipse cx="80" cy="134" rx="30" ry="18" fill="#ef6c45"/>
    <g fill="#ef6c45"><circle cx="48" cy="130" r="12"/></g>
    <g stroke="#bf4a2a" stroke-width="4"><path d="M70 120 L64 98 M86 120 L90 98"/></g>
    ${eyes(64, 90, 96, 5)}`,
  estrela: () => `
    <path d="M100 30 L120 80 L174 82 L132 114 L148 166 L100 136 L52 166 L68 114 L26 82 L80 80Z" fill="#ffab91" stroke="#ff7043" stroke-width="5" stroke-linejoin="round"/>
    <g fill="#ffe0d6">${[[100, 60], [140, 92], [124, 140], [76, 140], [60, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
    ${eyes(88, 112, 98, 6)}${blush(80, 120, 112)}
    <path d="M92 114 Q100 120 108 114" stroke="#2b2140" stroke-width="3" fill="none"/>`,
  guardachuva: () => `
    <path d="M30 92 Q100 10 170 92 Q152 82 136 92 Q118 80 100 92 Q82 80 64 92 Q48 82 30 92Z" fill="#7e57c2"/>
    <path d="M100 40 L64 92 M100 40 L136 92" stroke="#b39ddb" stroke-width="3"/>
    <rect x="96" y="92" width="8" height="54" fill="#5d4037"/>
    <ellipse cx="100" cy="164" rx="10" ry="18" fill="#ffccbc"/>
    <g fill="#fff"><circle cx="86" cy="66" r="10"/></g><circle cx="88" cy="68" r="5" fill="#2b2140"/>
    <path d="M112 72 Q122 90 116 104" stroke="#e57373" stroke-width="8" stroke-linecap="round" fill="none"/>`,
  tecela: () => `
    <circle cx="100" cy="100" r="80" fill="#1f1a5c"/>
    <g fill="#fff59d">${[[40, 50], [160, 44], [150, 150], [52, 152]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
    <path d="M30 140 Q100 60 170 140" stroke="#b3e5fc" stroke-width="10" fill="none" opacity=".5"/>
    <path d="M100 52 L112 86 L148 88 L120 108 L130 142 L100 122 L70 142 L80 108 L52 88 L88 86Z" fill="#ffe082"/>
    ${eyes(92, 108, 100, 5)}${blush(84, 116, 110)}
    <rect x="132" y="120" width="14" height="22" rx="3" fill="#f48fb1"/><path d="M139 120 V108" stroke="#8d6e63" stroke-width="2"/>`,
  golfinho: () => `
    <path d="M24 130 Q40 70 110 64 Q150 62 170 86 L190 80 L178 98 Q170 120 130 128 Q80 136 24 130Z" fill="#64b5f6"/>
    <path d="M100 66 L118 36 L124 68Z" fill="#42a5f5"/>
    <path d="M40 128 Q100 120 160 104 Q130 128 80 134Z" fill="#e3f2fd"/>
    <path d="M30 128 L8 112 L14 140Z" fill="#42a5f5"/>
    ${eyes(150, 150, 88, 5).replace(/<ellipse cx="150"[^>]*\/>/, '')}<circle cx="150" cy="88" r="5" fill="#2b2140"/>
    <path d="M160 100 Q170 104 178 98" stroke="#2b2140" stroke-width="2.5" fill="none"/>`,
  peixelua: () => `
    <ellipse cx="96" cy="100" rx="64" ry="58" fill="#b0bec5"/>
    <path d="M96 44 L110 6 L124 50Z M96 156 L110 194 L124 150Z" fill="#90a4ae"/>
    <path d="M152 70 Q176 100 152 130Z" fill="#90a4ae"/>
    <ellipse cx="96" cy="118" rx="44" ry="26" fill="#eceff1"/>
    ${eyes(64, 64, 90, 7).replace(/<ellipse cx="64" cy="90"[^>]*\/>/, '')}<circle cx="64" cy="90" r="7" fill="#2b2140"/><circle cx="66" cy="87" r="2.5" fill="#fff"/>
    <ellipse cx="44" cy="104" rx="6" ry="4" fill="#78909c"/>${blush(70, 70, 106)}`,
  sopro: () => `
    <path d="M40 110 Q30 60 80 60 Q90 30 130 44 Q172 40 168 86 Q190 110 160 132 Q150 160 110 150 Q70 166 52 140 Q24 136 40 110Z" fill="#d1c4e9"/>
    <path d="M60 100 q20 -16 40 0 t40 0" stroke="#9575cd" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eyes(86, 118, 104, 7)}${blush(74, 130, 120)}
    <path d="M90 126 Q102 136 114 126" stroke="#2b2140" stroke-width="3" fill="none"/>
    <path d="M168 86 q16 -6 22 -20 M164 132 q18 4 26 18" stroke="#b39ddb" stroke-width="4" fill="none" stroke-linecap="round"/>`,
};


export const CARDS = [
  { id: 'raposa', name: 'Raposa da Lua', world: 'lanternas', rare: false, fact: 'Nas lendas japonesas, as raposas são espíritos mágicos que ganham mais caudas conforme ficam mais sábias.' },
  { id: 'carpa', name: 'Carpa Dourada', world: 'lanternas', rare: false, fact: 'Carpas coloridas nadam nos lagos dos jardins japoneses. Uma lenda antiga conta que a carpa que sobe a cachoeira vira dragão.' },
  { id: 'kodama', name: 'Espírito da Floresta', world: 'lanternas', rare: false, fact: 'No folclore japonês, existem espíritos que moram dentro das árvores antigas da floresta.' },
  { id: 'tartaruga', name: 'Tartaruga do Lago', world: 'lanternas', rare: false, fact: 'No Japão, a tartaruga é símbolo de vida longa.' },
  { id: 'coruja', name: 'Coruja das Lanternas', world: 'lanternas', rare: false, fact: 'Na nossa história, ela cuida das lanternas do festival durante a noite.' },
  { id: 'gato', name: 'Gato da Sorte', world: 'lanternas', rare: false, fact: 'No Japão, estátuas de gatinho acenando com a patinha ficam em lojas e restaurantes para trazer boa sorte.' },
  { id: 'guaxinim', name: 'Guaxinim do Templo', world: 'lanternas', rare: true, fact: 'Ele é inspirado num animal de verdade do Japão, parecido com um guaxinim. Nas lendas, adora pregar peças.' },
  { id: 'dragao', name: 'Dragão das Nuvens', world: 'lanternas', rare: true, fact: 'Nas lendas japonesas, os dragões moram na água e nas nuvens e trazem a chuva.' },
  { id: 'grou', name: 'Grou da Neblina', world: 'lanternas', rare: true, fact: 'No Japão, o grou é símbolo de vida longa, e muita gente faz grous de papel com dobradura.' },
  { id: 'coelho', name: 'Coelho da Lua', world: 'lanternas', rare: true, fact: 'No Japão contam que, olhando a lua cheia, dá pra ver um coelho fazendo bolinhos de arroz.' },
  { id: 'esquilo', world: 'bambus', name: 'Esquilo Planador', rare: false, fact: 'No Japão vive um esquilo voador que plana de árvore em árvore usando uma pele entre as patinhas.' },
  { id: 'libelula', world: 'bambus', name: 'Libélula Vermelha', rare: false, fact: 'No outono japonês aparecem muitas libélulas vermelhas, e existe até uma canção infantil famosa sobre elas.' },
  { id: 'cigarra', world: 'bambus', name: 'Cigarra Cantora', rare: false, fact: 'No verão do Japão, o canto das cigarras é tão forte que vira o som da estação.' },
  { id: 'arganaz', world: 'bambus', name: 'Arganaz Dorminhoco', rare: false, fact: 'Nas montanhas do Japão vive um roedor pequenininho que dorme o inverno inteiro.' },
  { id: 'martim', world: 'bambus', name: 'Martim-Pescador', rare: false, fact: 'O martim-pescador mergulha rapidinho na água para pegar peixinhos.' },
  { id: 'bambu', world: 'bambus', name: 'Espírito do Bambu', rare: false, fact: 'Na nossa história, ele cuida da floresta e cresce um pouquinho a cada letra bem escrita.' },
  { id: 'princesa', world: 'bambus', name: 'Pequena do Bambu Brilhante', rare: true, fact: 'Um conto japonês muito antigo fala de uma menina encontrada dentro de um bambu que brilhava, e que no fim volta para a lua.' },
  { id: 'salamandra', world: 'bambus', name: 'Salamandra Gigante', rare: true, fact: 'A salamandra-gigante-do-japão é uma das maiores salamandras do mundo e pode passar de um metro.' },
  { id: 'serow', world: 'bambus', name: 'Cabrito da Montanha', rare: true, fact: 'Nas montanhas do Japão vive um animal parecido com uma cabra, que é protegido por lei.' },
  { id: 'rouxinol', world: 'bambus', name: 'Rouxinol da Primavera', rare: true, fact: 'No Japão, o canto de um passarinho verde-oliva é um dos sinais de que a primavera chegou.' },
  { id: 'mochi', world: 'mercado', name: 'Bolinho da Sorte', rare: false, fact: 'No Japão, bolinhos de arroz macios são comidos em festas, principalmente no Ano-Novo.' },
  { id: 'kappa', world: 'mercado', name: 'Duende do Riacho', rare: false, fact: 'Nas lendas japonesas, existe um duende dos rios com um pratinho de água no alto da cabeça.' },
  { id: 'baku', world: 'mercado', name: 'Comedor de Pesadelos', rare: false, fact: 'Uma lenda antiga fala de uma criatura que come os pesadelos das pessoas enquanto elas dormem.' },
  { id: 'shisa', world: 'mercado', name: 'Leãozinho Guardião', rare: false, fact: 'Em Okinawa, no sul do Japão, estátuas de leão-cachorro ficam nos telhados e portões para proteger as casas.' },
  { id: 'daruma', world: 'mercado', name: 'Boneco da Persistência', rare: false, fact: 'No Japão, quem faz um pedido pinta um olho de um boneco redondinho; quando o pedido se realiza, pinta o outro.' },
  { id: 'peixedoce', world: 'mercado', name: 'Peixinho de Doce', rare: false, fact: 'No Japão existe um bolinho em forma de peixe, recheado com doce de feijão.' },
  { id: 'sapo', world: 'mercado', name: 'Sapinho da Volta', rare: true, fact: 'Em japonês, a palavra sapo soa igual a voltar. Por isso, há amuletos de sapo para quem viaja voltar bem pra casa.' },
  { id: 'cervo', world: 'mercado', name: 'Cervo do Parque', rare: true, fact: 'Na cidade de Nara, no Japão, os cervos andam soltos pelo parque e alguns até se curvam para os visitantes.' },
  { id: 'macaco', world: 'mercado', name: 'Macaco das Águas Quentes', rare: true, fact: 'No inverno japonês, alguns macacos tomam banho em fontes de água quente no meio da neve.' },
  { id: 'vagalume', world: 'mercado', name: 'Vaga-lume do Verão', rare: true, fact: 'No verão japonês, muitas famílias saem à noite para ver os vaga-lumes perto dos rios.' },

  { id: 'polvo', world: 'porto', name: 'Polvo Abraçador', rare: false, fact: 'O polvo tem oito braços e três corações.' },
  { id: 'baiacu', world: 'porto', name: 'Baiacu Espinhudo', rare: false, fact: 'Quando leva um susto, o baiacu enche o corpo de água e fica redondo como uma bola.' },
  { id: 'caranguejo', world: 'porto', name: 'Caranguejo Pernalonga', rare: false, fact: 'No mar do Japão vive o caranguejo-aranha-gigante, que tem as pernas mais compridas de todos os caranguejos.' },
  { id: 'aguaviva', world: 'porto', name: 'Água-viva Flutuante', rare: false, fact: 'A água-viva não tem cérebro e é feita quase toda de água.' },
  { id: 'lula', world: 'porto', name: 'Lula-vagalume', rare: false, fact: 'Na primavera, as lulas-vagalume fazem o mar de uma baía do Japão brilhar de azul.' },
  { id: 'lontra', world: 'porto', name: 'Lontra-marinha', rare: false, fact: 'A lontra-marinha dorme boiando de barriga pra cima e às vezes segura a pata de outra lontra pra não se separarem.' },
  { id: 'cavalomarinho', world: 'porto', name: 'Cavalo-marinho', rare: true, fact: 'No cavalo-marinho, é o papai que carrega os filhotes numa bolsinha na barriga.' },
  { id: 'baleia', world: 'porto', name: 'Baleia Cantora', rare: true, fact: 'As baleias-jubarte cantam canções compridas que podem ser ouvidas de longe debaixo d’água.' },
  { id: 'gaivota', world: 'ilha', name: 'Gaivota do Farol', rare: false, fact: 'As gaivotas conseguem beber água do mar: perto dos olhos elas têm glândulas que tiram o excesso de sal.' },
  { id: 'ermitao', world: 'ilha', name: 'Caranguejo-ermitão', rare: false, fact: 'O caranguejo-ermitão mora numa concha emprestada e troca de casa quando cresce.' },
  { id: 'estrela', world: 'ilha', name: 'Estrela-do-mar', rare: false, fact: 'Muitas estrelas-do-mar conseguem fazer crescer de novo um braço que perderam.' },
  { id: 'guardachuva', world: 'ilha', name: 'Guarda-chuva Saltitante', rare: false, fact: 'Uma lenda japonesa conta que objetos muito antigos, como guarda-chuvas, ganham vida depois de cem anos.' },
  { id: 'tecela', world: 'ilha', name: 'Estrela Tecelã', rare: false, fact: 'Na Festa das Estrelas, em julho, as pessoas no Japão escrevem desejos em papeizinhos e penduram em galhos de bambu.' },
  { id: 'golfinho', world: 'ilha', name: 'Golfinho Saltador', rare: false, fact: 'O golfinho dorme com metade do cérebro de cada vez, pra continuar nadando e respirando.' },
  { id: 'peixelua', world: 'ilha', name: 'Peixe-lua', rare: true, fact: 'O peixe-lua é um dos peixes com espinha mais pesados do mundo e adora tomar sol perto da superfície.' },
  { id: 'sopro', world: 'ilha', name: 'Sopro do Avesso, agora amigo', rare: true, fact: 'Da história do jogo: ele só queria brincar. Agora ajuda a lembrar pra que lado cada letra olha.' },
];

export function creature(id, size = 140) {
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-hidden="true">${C[id]()}</svg>`;
}

// ---------- mapa ----------
// Posições das estações em coordenadas do viewBox 1000x700.
export const STOPS = [
  [150, 600], [330, 500], [210, 360], [430, 270], [640, 360], [820, 220],
];

// O chefão fica depois da última lanterna. state: 'locked' | 'open' | 'won'.
export const BOSS_AT = [940, 330];
function bossNode(state) {
  const [x, y] = BOSS_AT;
  const fill = state === 'locked' ? '#6f6390' : state === 'won' ? '#d1c4e9' : '#9575cd';
  const face = state === 'won'
    ? '<path d="M-14 4 Q-10 -2 -6 4 M6 4 Q10 -2 14 4" stroke="#2b2140" stroke-width="3" fill="none"/><path d="M-8 14 Q0 22 8 14" stroke="#2b2140" stroke-width="3" fill="none"/>'
    : '<path d="M-18 -6 L-6 -2 M18 -6 L6 -2" stroke="#2b2140" stroke-width="3"/><circle cx="-10" cy="4" r="4" fill="#2b2140"/><circle cx="10" cy="4" r="4" fill="#2b2140"/><path d="M-8 18 Q0 12 8 18" stroke="#2b2140" stroke-width="3" fill="none"/>';
  return `<path d="M820 220 Q900 250 ${x} ${y}" stroke="#fff3c4" stroke-opacity=".3" stroke-width="10" stroke-dasharray="4 14" fill="none" stroke-linecap="round"/>
  <g class="stop boss ${state}" data-boss="1" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="Chefão do capítulo">
    ${state === 'open' ? '<circle r="62" fill="#b39ddb" opacity=".25"/>' : ''}
    <path d="M-44 10 Q-52 -24 -20 -26 Q-12 -46 12 -38 Q40 -44 40 -14 Q56 4 36 22 Q28 40 4 34 Q-22 44 -34 28 Q-54 26 -44 10Z" fill="${fill}" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
    ${face}
    ${state === 'won' ? '<path d="M30 -40 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-10 6 l3 -11 l-8 -7 l11 -1Z" fill="#ffd54f"/>' : ''}
    <text y="64" text-anchor="middle" class="stopnum">${state === 'won' ? 'vencido!' : 'chefão'}</text>
  </g>`;
}

export function mapSVG(lit = [], scene = 'lanternas', boss = null) {
  const path = 'M150 600 C240 600 300 560 330 500 S220 420 210 360 S360 270 430 270 S600 330 640 360 S780 260 820 220';
  const lanterns = STOPS.map(([x, y], i) => {
    const on = lit.includes(i);
    return `<g class="stop${on ? ' on' : ''}" data-i="${i}" transform="translate(${x} ${y})" tabindex="0" role="button">
      ${on ? '<circle r="56" fill="url(#glow)"/>' : ''}
      <line x1="0" y1="-62" x2="0" y2="-44" stroke="#2b2140" stroke-width="3"/>
      <rect x="-26" y="-46" width="52" height="8" rx="3" fill="#3b2b55"/>
      <rect x="-30" y="-38" width="60" height="62" rx="24" fill="${on ? '#ffb347' : '#6f6390'}" stroke="${on ? '#ffe7a3' : '#8f84b0'}" stroke-width="3"/>
      <path d="M-28 -18 H28 M-30 4 H30" stroke="${on ? '#e07b2a' : '#5b507c'}" stroke-width="3"/>
      <rect x="-26" y="24" width="52" height="8" rx="3" fill="#3b2b55"/>
      <text y="60" text-anchor="middle" class="stopnum">${i + 1}</text>
    </g>`;
  }).join('');
  const petals = Array.from({ length: 22 }, (_, i) => {
    const x = (i * 137) % 1000, y = (i * 263) % 640 + 30;
    return `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#ffc1d6" opacity=".7" transform="rotate(${i * 40} ${x} ${y})"/>`;
  }).join('');
  const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 211) % 1000}" cy="${(i * 97) % 260}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.4 + (i % 5) / 10}"/>`).join('');
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-4 -40 6 -70" stroke="#5b3a4a" stroke-width="10" fill="none"/>
    <g fill="#ffb7cf"><circle cx="-20" cy="-80" r="30"/><circle cx="20" cy="-90" r="32"/><circle cx="0" cy="-110" r="28"/><circle cx="36" cy="-66" r="20"/></g>
    <g fill="#ffd6e4"><circle cx="-10" cy="-96" r="12"/><circle cx="24" cy="-100" r="10"/></g></g>`;
  return `<svg viewBox="0 0 1000 700" class="map" role="img" aria-label="Mapa">
  <defs>
    ${scene === 'porto' ? '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b3e"/><stop offset=".6" stop-color="#1c3a6e"/><stop offset="1" stop-color="#2f5d8f"/></linearGradient>' : scene === 'ilha' ? '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090a2a"/><stop offset=".55" stop-color="#26206a"/><stop offset="1" stop-color="#5b3f9a"/></linearGradient>' : scene === 'bambus' ? '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2a3a"/><stop offset=".6" stop-color="#1f4f4a"/><stop offset="1" stop-color="#3d7a5c"/></linearGradient>' : scene === 'mercado' ? '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a78"/><stop offset=".55" stop-color="#c2508a"/><stop offset="1" stop-color="#ffa36c"/></linearGradient>' : '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1440"/><stop offset=".6" stop-color="#3d2a6e"/><stop offset="1" stop-color="#6b4a8f"/></linearGradient>'}
    <radialGradient id="glow"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="moonglow"><stop offset=".4" stop-color="#fff6d0" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1000" height="700" fill="url(#sky)"/>
  ${stars}
  <circle cx="860" cy="90" r="110" fill="url(#moonglow)"/>
  <path d="M880 40 A55 55 0 1 0 880 150 A72 72 0 0 1 880 40Z" fill="#fff3c4"/>
${scene === 'porto' ? `  <path d="M0 330 Q500 300 1000 330 L1000 700 L0 700Z" fill="#12355e"/>
  ${[360, 420, 480, 540, 600, 660].map((y, i) => `<path d="M${(i * 173) % 300} ${y} q30 -10 60 0 t60 0 M${500 + (i * 97) % 300} ${y + 20} q30 -10 60 0 t60 0" stroke="#4f86c6" stroke-width="3" fill="none" opacity=".6"/>`).join('')}
  <path d="M0 330 L140 330 L140 700 L0 700Z" fill="#6b4a3a"/>${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="0" y="${340 + k * 60}" width="140" height="6" fill="#4e3529"/>`).join('')}
  <g transform="translate(90 120)"><rect x="-22" y="0" width="44" height="210" fill="#f4f1ff"/><rect x="-22" y="40" width="44" height="26" fill="#d84b5a"/><rect x="-22" y="110" width="44" height="26" fill="#d84b5a"/><rect x="-30" y="-36" width="60" height="38" rx="6" fill="#ffe08a"/><path d="M-36 -36 H36 L0 -70Z" fill="#d84b5a"/><path d="M30 -18 L260 -60 L260 30Z" fill="#fff3c4" opacity=".18"/></g>
  ${[[560, 470, 1], [880, 600, 1.2], [300, 640, .9]].map(([x, y, sc]) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-70 0 H70 L50 30 H-50Z" fill="#c9455a"/><rect x="-4" y="-90" width="8" height="90" fill="#4e3529"/><path d="M4 -86 L60 -10 H4Z" fill="#f4f1ff"/><path d="M-4 -70 L-44 -10 H-4Z" fill="#ffe7a3"/></g>`).join('')}
  ${[[240, 560], [430, 600], [700, 540], [960, 500], [820, 660]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="26" fill="url(#glow)"/><rect x="-9" y="-12" width="18" height="20" rx="6" fill="#ffb347"/></g>`).join('')}
` : scene === 'ilha' ? `  <path d="M0 470 Q500 440 1000 470 L1000 700 L0 700Z" fill="#1b2a6b"/>
  <path d="M200 520 Q330 330 520 350 Q700 330 820 520Z" fill="#2f6b4a"/><path d="M200 520 Q510 480 820 520 Q510 560 200 520Z" fill="#e8d6a8"/>
  <g transform="translate(520 360)"><rect x="-60" y="-10" width="120" height="10" rx="3" fill="#d84b5a"/><rect x="-50" y="0" width="10" height="70" fill="#d84b5a"/><rect x="40" y="0" width="10" height="70" fill="#d84b5a"/><rect x="-46" y="12" width="92" height="7" fill="#d84b5a"/></g>
  ${[[330, 380], [700, 400], [440, 330]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0 Q-6 -60 10 -110" stroke="#6b4a3a" stroke-width="9" fill="none"/><path d="M10 -110 q-50 -10 -70 20 M10 -110 q50 -10 70 20 M10 -110 q-20 -40 -60 -40 M10 -110 q20 -40 60 -40" stroke="#3f9a5a" stroke-width="12" fill="none" stroke-linecap="round"/></g>`).join('')}
  ${Array.from({ length: 6 }, (_, i) => `<path d="M${120 + i * 160} ${80 + (i % 3) * 40} l60 30" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join('')}
  ${[540, 600, 660].map((y, i) => `<path d="M${(i * 211) % 400} ${y} q30 -10 60 0 t60 0 M${600 + (i * 97) % 300} ${y + 10} q30 -10 60 0 t60 0" stroke="#5a7fd6" stroke-width="3" fill="none" opacity=".6"/>`).join('')}
` : scene === 'bambus' ? `  <path d="M0 440 Q250 380 500 430 T1000 410 L1000 700 L0 700Z" fill="#1d4a3a"/>
  ${[30, 95, 470, 545, 905, 960, 700].map((x, i) => `<g><rect x="${x}" y="${i % 2 ? 40 : 0}" width="${18 + (i % 3) * 4}" height="${700}" fill="${i % 2 ? '#5fae6b' : '#4c9a5a'}"/>${[1, 2, 3, 4, 5, 6].map((k) => `<rect x="${x - 2}" y="${(i % 2 ? 40 : 0) + k * 105}" width="${22 + (i % 3) * 4 + 4}" height="6" rx="3" fill="#2f6f3e"/>`).join('')}<path d="M${x + 10} ${150 + i * 30} q40 -20 70 -6 q-40 4 -70 6Z M${x + 10} ${300 + i * 20} q-40 -20 -66 -2 q36 4 66 2Z" fill="#7cc47f"/></g>`).join('')}
  <g transform="translate(760 520)"><path d="M-70 0 H70 L52 -34 H-52Z" fill="#8d3b3b"/><rect x="-50" y="0" width="100" height="80" fill="#c9a27a"/><rect x="-14" y="30" width="28" height="50" fill="#ffd27a"/></g>
  <ellipse cx="600" cy="650" rx="240" ry="34" fill="#2e86c1" opacity=".45"/>
` : scene === 'mercado' ? `  <path d="M0 430 Q250 360 500 410 T1000 390 L1000 700 L0 700Z" fill="#5a2f6e"/>
  ${[[10, 430, '#e53935'], [470, 545, '#1e88e5'], [690, 455, '#43a047'], [850, 570, '#8e24aa']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">
    <rect x="0" y="30" width="150" height="90" fill="#f5e1c8"/><rect x="20" y="60" width="110" height="34" fill="#c9a27a"/>
    <path d="M-10 30 L160 30 L150 0 L0 0Z" fill="${c}"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${k * 32} 30 Q${k * 32 + 16} 46 ${k * 32 + 32} 30Z" fill="${k % 2 ? '#fff' : c}"/>`).join('')}
    <circle cx="45" cy="56" r="10" fill="#fff" stroke="#f3c6d6" stroke-width="2"/><circle cx="75" cy="56" r="10" fill="#ffd6e4"/><circle cx="105" cy="56" r="10" fill="#c5e1a5"/></g>`).join('')}
  <path d="M0 200 Q250 250 500 200 T1000 220" stroke="#2b2140" stroke-width="2" fill="none"/>
  ${[40, 120, 200, 280, 360, 440, 520, 600, 680, 760, 840, 920].map((x, i) => `<path d="M${x} ${212 + Math.sin(i) * 10} l20 0 l-10 26Z" fill="${['#e53935', '#ffd54f', '#43a047', '#1e88e5'][i % 4]}"/>`).join('')}
` : `  <path d="M380 330 L560 120 Q575 108 590 120 L770 330Z" fill="#5a4a8a"/>
  <path d="M520 168 L560 120 Q575 108 590 120 L630 168 Q610 160 596 176 Q580 158 566 176 Q548 158 520 168Z" fill="#f4f1ff"/>
  <path d="M0 420 Q250 330 500 400 T1000 380 L1000 700 L0 700Z" fill="#2e2457"/>
  <g transform="translate(60 330)" fill="#d84b5a"><rect x="0" y="0" width="150" height="16" rx="4"/><rect x="10" y="26" width="130" height="10"/><rect x="22" y="16" width="14" height="110"/><rect x="114" y="16" width="14" height="110"/></g>
  <g transform="translate(880 300)"><path d="M-50 0 H50 L40 -20 H-40Z M-40 -24 H40 L30 -44 H-30Z M-30 -48 H30 L20 -68 H-20Z" fill="#c9455a"/><rect x="-30" y="0" width="60" height="70" fill="#4a3b78"/><rect x="-10" y="30" width="20" height="40" fill="#ffd27a"/></g>
  <path d="M520 560 Q640 500 760 560" stroke="#d84b5a" stroke-width="14" fill="none"/><path d="M520 560 L520 600 M760 560 L760 600 M600 534 L600 590 M680 534 L680 590" stroke="#d84b5a" stroke-width="8"/>
  <ellipse cx="640" cy="640" rx="210" ry="40" fill="#3f6fb0" opacity=".55"/>
  ${tree(40, 520, 1.1)}${tree(560, 440, .8)}${tree(960, 560, 1.2)}${tree(740, 430, .7)}
  <path d="M0 250 Q250 290 500 240 T1000 260" stroke="#2b2140" stroke-width="2" fill="none"/>
  ${[60, 160, 260, 360, 460, 560, 660, 760, 860, 960].map((x, i) => `<circle cx="${x}" cy="${262 + Math.sin(i) * 14}" r="9" fill="${i % 2 ? '#ffb347' : '#ff7a8a'}"/>`).join('')}
`}
  <path d="${path}" stroke="#fff3c4" stroke-opacity=".35" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="${path}" stroke="#fff3c4" stroke-width="4" stroke-dasharray="2 18" fill="none" stroke-linecap="round"/>
  ${petals}
  ${boss ? bossNode(boss) : ''}
  ${lanterns}
</svg>`;
}
