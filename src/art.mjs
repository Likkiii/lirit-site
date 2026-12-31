// Essay cover drawings, icons and pitch lines
const svg = (box, inner, cls) => `<svg class="${cls}" viewBox="0 0 ${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;

// thin line drawings, coloured by the page
const cv = d => svg('400 220', `<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</g>`, 'cv');
export const covers = {
  chase: cv('<path d="M-10 190C90 190 70 40 160 46S180 180 252 158 262 60 328 56"/><circle cx="338" cy="54" r="9"/><circle class="dot" cx="72" cy="143" r="8"/>'),
  buried: cv('<path d="M-5 104Q110 88 210 100T405 92M262 172Q250 130 266 94 268 70 252 52M252 52Q224 50 218 28 246 24 252 52ZM263 74Q288 74 296 52 270 46 263 74Z"/><circle class="dot" cx="262" cy="180" r="8"/>'),
  stack: cv('<path d="M110 66H290V180H110ZM110 66 200 130 290 66"/><circle class="dot" cx="290" cy="66" r="8"/>'),
};

const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const fill = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${d}</svg>`;
export const icons = {
  instagram: line('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.3 6.7h.01"/>'),
  youtube: fill('<path fill-rule="evenodd" d="M6 4.8h12a5 5 0 0 1 5 5v4.4a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V9.800a5 5 0 0 1 5-5Zm4 3.700v7l6-3.500Z"/>'),
  medium: fill('<circle cx="6.800" cy="12" r="6"/><ellipse cx="16.500" cy="12" rx="3" ry="5.700"/><ellipse cx="21.900" cy="12" rx="1.100" ry="5"/>'),
  substack: fill('<path d="M3 2h18v2.800H3zM3 6.800h18v2.800H3zM3 11.600h18V22l-9-5-9 5z"/>'),
  linkedin: fill('<path d="M3 9h4v12H3zM9.500 9h3.800v1.700c.6-1.100 1.900-2 3.800-2 3.300 0 4.400 2.100 4.400 5.300v7h-4v-6.300c0-1.600-.5-2.600-1.900-2.600-1.500 0-2.100 1.100-2.100 2.600V21h-4z"/><circle cx="5" cy="5" r="2.200"/>'),
  email: line('<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="m3.500 7.500 8.500 6 8.500-6"/>'),
  home: line('<path d="M4 11 12 4l8 7v9h-5.500v-6h-5v6H4z"/>'),
  coaching: line('<path d="M7 7v10M3.500 9.500v5M17 7v10M20.500 9.500v5M7 12h10"/>'),
  writing: line('<path d="M4 20l1.200-4.800L16.500 3.900l3.600 3.600L8.800 18.800zM14 6.400l3.600 3.600M12.500 20H20"/>'),
  achievements: line('<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.500 4.500 3.700 4.800M17 6h3.500c0 3-1.500 4.500-3.700 4.800M12 15v4M8 20h8"/>'),
  play: line('<path d="M8 5.500v13l10.500-6.500z"/>'),
  camera: line('<path d="M3 8h4l1.800-2.500h6.400L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>'),
  go: line('<path d="M7 17 17 7M8.500 7H17v8.500"/>'),
};
export const pitch = svg('1200 700', '<g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M600 0V700M0 150H190V550H0M0 260H70V440H0M1200 150H1010V550H1200"/><circle cx="600" cy="350" r="150"/><path d="M190 280Q250 350 190 420"/></g>', 'pitch');
