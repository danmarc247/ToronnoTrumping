const nodes = [[0,-32],[-17,-21],[17,-21],[-17,-4],[17,-4],[0,2],[-17,14],[17,14],[0,21],[0,33]];
const tree = '<path d="M0 -32L-17 -21H17L0 -32V33M-17 -21V14H17V-21L0 2L-17 -21M-17 -4H17L-17 14L0 21L17 14L-17 -4M0 -32L17 -4M0 -32L-17 -4"/>' +
  nodes.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="currentColor"/>`).join('');
const water = '<path d="M-27 -17H27L0 24ZM-27 4Q-20 0 -13 4T1 4T15 4T29 4M-23 13Q-17 9 -11 13T1 13T13 13T25 13"/><circle cy="-7" r="4" fill="currentColor"/>';
const flame = '<path d="M0 -31L28 19H-28ZM-3 27C-30 13 -4 0 -5 -18Q8 -9 6 3L13 -4Q20 18 -3 27Z" fill="#34121f"/><path d="M0 22Q-9 17 1 4Q9 15 0 22" fill="currentColor"/>';
const sun = '<circle r="16"/><circle r="10" fill="currentColor"/>' +
  Array.from({length:16}, (_,i) => `<path transform="rotate(${i*22.5})" d="M0 -20V-${i%2 ? 26 : 34}"/>`).join('');
const letter = '<path d="M-26 -16H26V16H-26ZM-26 -16L0 5L26 -16M-26 16L-6 0M26 16L6 0"/><circle r="5" fill="currentColor"/>';

export function endingSeal(kind: 'tree'|'lake'|'fire'|'sun'|'letter') {
  return `<svg class="fate-seal ending-seal" viewBox="-50 -50 100 100" aria-hidden="true" fill="none" stroke="currentColor">
    <circle r="46"/><circle r="41" stroke-dasharray="1 3.6" stroke-width="4"/>
    <g stroke-width="1.6">${({tree,lake:water,fire:flame,sun,letter})[kind]}</g>
  </svg>`;
}
