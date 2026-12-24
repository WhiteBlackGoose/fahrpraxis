import type { Mesher, V3 } from '../gfx/mesher';

export type PropKind = 'bench' | 'bin' | 'cone' | 'barrier' | 'postbox' | 'litfass' | 'bikerack' | 'fountain' | 'excavator' | 'shelter' | 'planter' | 'charger' | 'hedge';
/** Street furniture; front faces +Z. */
export function prop(M: Mesher, kind: PropKind, len = 2): void {
  switch (kind) {
    case 'bench': M.color('#8a5a33'); for (let i = 0; i < 4; i++) M.box('plain', -0.9, 0.44, -0.2 + i * 0.12, 0.9, 0.48, -0.1 + i * 0.12); for (let i = 0; i < 3; i++) M.box('plain', -0.9, 0.58 + i * 0.13, -0.28, 0.9, 0.68 + i * 0.13, -0.24); M.color('#2a2d30').box('plain', -0.75, 0, -0.25, -0.69, 0.46, 0.24).box('plain', 0.69, 0, -0.25, 0.75, 0.46, 0.24); break;
    case 'bin': M.color('#d2691e').cyl('plain', 0.2, 0.45, 1.05, 12, 0.22); M.color('#444a4e').cyl('plain', 0.03, 0, 1.2, 6); break;
    case 'cone': M.color('#d8431a').cyl('plain', 0.17, 0.03, 0.62, 12, 0.03).box('plain', -0.2, 0, -0.2, 0.2, 0.03, 0.2); M.color('#ffffff').cyl('plain', 0.128, 0.25, 0.4, 12, 0.093, false); break;
    case 'barrier': for (let i = 0; i < 8; i++) M.color(i % 2 ? '#c1121c' : '#f5f5f5').box('plain', -1 + i * 0.25, 0.8, -0.03, -0.75 + i * 0.25, 1.05, 0.03); M.color('#777777').box('plain', -0.95, 0, -0.25, -0.88, 0.85, 0.25).box('plain', 0.88, 0, -0.25, 0.95, 0.85, 0.25); M.color('#ff9d1c'); for (const x of [-0.8, 0.8]) { M.push().translate(x, 1.18, 0).box('lampAmber', -0.08, -0.1, -0.05, 0.08, 0.1, 0.05).pop(); } break;
    case 'postbox': M.color('#f2c200').box('plain', -0.3, 0.7, -0.2, 0.3, 1.5, 0.2); M.color('#111111').box('plain', -0.2, 1.3, 0.2, 0.2, 1.34, 0.21); M.color('#555555').box('plain', -0.06, 0, -0.06, 0.06, 0.7, 0.06); break;
    case 'litfass': M.color('#d9d2c0').cyl('plain', 0.72, 0, 0.35, 20); for (let i = 0; i < 6; i++) { M.color(['#c0392b', '#e8c547', '#2e86ab', '#f0ece0', '#3c6e47', '#7b3f61'][i]).lathe('plain', [[0.68, 0.35], [0.68, 2.6]], 4, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3); } M.color('#3f6b5c').cyl('plain', 0.82, 2.6, 2.75, 20).cyl('plain', 0.78, 2.75, 3.3, 20, 0.05); break;
    case 'bikerack': M.color('#9aa0a4'); for (let i = 0; i < 4; i++) { const x = -1.5 + i; M.tube('plain', [[x, 0, -0.35], [x, 0.8, -0.35], [x, 0.85, -0.3], [x, 0.85, 0.3], [x, 0.8, 0.35], [x, 0, 0.35]], 0.022, 5); } break;
    case 'fountain': M.color('#b8ad98').lathe('plain', [[4, 0], [4, 0.6], [3.6, 0.6], [3.6, 0.3]], 32); M.color('#5d8ea3').lathe('water', [[3.6, 0.42], [0.001, 0.42]], 32); M.color('#b8ad98').lathe('plain', [[0.7, 0.3], [0.4, 0.8], [0.35, 1.8], [1.5, 2.1], [1.6, 2.3], [0.3, 2.2], [0.25, 3.2], [0.5, 3.5], [0.001, 3.9]], 20); M.color('#cfe6ee'); for (let i = 0; i < 10; i++) { const a = i * 0.628; const p: V3[] = []; for (let k = 0; k <= 6; k++) { const t = k / 6; p.push([Math.sin(a) * (1.5 + t * 1.3), 2.25 + t * 0.7 - t * t * 2.5, Math.cos(a) * (1.5 + t * 1.3)]); } M.tube('water', p, 0.03, 4); } break;
    case 'excavator': M.color('#2a2c2e').box('plain', -1.3, 0, -1.6, -0.8, 0.75, 1.6).box('plain', 0.8, 0, -1.6, 1.3, 0.75, 1.6); M.color('#e4a51b').box('plain', -1.15, 0.8, -1.9, 1.15, 1.7, 0.9).box('plain', -1.1, 1.7, -0.2, 0.1, 2.9, 1.0); M.color('#20282d').box('plain', -1.06, 1.9, 1.0, 0.06, 2.8, 1.03).box('plain', -1.13, 1.9, -0.1, -1.1, 2.8, 0.9); M.color('#e4a51b').tube('plain', [[0.6, 1.4, 0.8], [0.6, 3.6, 2.4], [0.6, 3.2, 3.6], [0.6, 1.2, 4.4]], 0.18, 6); M.color('#555555').box('plain', 0.1, 0.3, 4.0, 1.1, 1.2, 4.7); break;
    case 'shelter': M.color('#5b6369'); for (const x of [-len / 2, 0, len / 2]) M.box('plain', x - 0.04, 0, -1, x + 0.04, 2.5, -0.92); M.box('plain', -len / 2 - 0.1, 2.45, -1.05, len / 2 + 0.1, 2.57, 0.55); M.color('#ffffff').box('glass', -len / 2, 0.25, -0.98, len / 2, 2.3, -0.96); M.color('#8a5a33').box('plain', -len / 2 + 0.4, 0.46, -0.85, 0.8, 0.52, -0.45); M.color('#24507a').box('plain', len / 2 - 1.3, 0.5, -0.9, len / 2 - 0.2, 2.1, -0.82); break;
    case 'planter': M.color('#9b9488').box('plain', -0.7, 0, -0.35, 0.7, 0.5, 0.35); M.color('#4d7a35').box('plain', -0.62, 0.5, -0.28, 0.62, 0.72, 0.28); for (let i = 0; i < 8; i++) M.color(['#d4364a', '#e8b13a', '#f0f0f0'][i % 3]).box('plain', -0.6 + i * 0.15, 0.7, -0.2 + (i % 3) * 0.13, -0.5 + i * 0.15, 0.82, -0.1 + (i % 3) * 0.13, 'y'); break;
    case 'charger': M.color('#eef1f1').box('plain', -0.25, 0, -0.16, 0.25, 1.6, 0.16); M.color('#1e9e6a').box('plain', -0.25, 1.35, 0.16, 0.25, 1.5, 0.17); M.color('#111111').box('plain', -0.15, 1.0, 0.16, 0.15, 1.25, 0.17).tube('plain', [[0.26, 0.9, 0], [0.4, 0.5, 0.1], [0.42, 0.3, 0.2], [0.27, 0.7, 0.1]], 0.02, 5); break;
    case 'hedge': M.color('#ffffff').box('hedge', -len / 2, 0, -0.3, len / 2, 1.05, 0.3, 'y', 0.9); break;
  }
}
export function lampPost(M: Mesher, old: boolean): V3 {
  if (old) {
    M.color('#22302b').cyl('plain', 0.09, 0, 0.9, 8, 0.06).cyl('plain', 0.045, 0.9, 3.7, 8, 0.04, false).box('plain', -0.4, 3.35, -0.02, 0.4, 3.39, 0.02);
    M.lathe('plain', [[0.05, 3.7], [0.16, 3.85]], 6).lathe('plain', [[0.27, 4.35], [0.05, 4.62], [0.03, 4.75]], 6);
    M.color('#ffe2a8').lathe('lamp', [[0.15, 3.85], [0.24, 4.35]], 6);
    return [0, 4.1, 0];
  }
  M.color('#6d757a').cyl('plain', 0.09, 0, 1, 8).cyl('plain', 0.07, 1, 7.2, 8, 0.05, false).tube('plain', [[0, 7.1, 0], [0, 7.6, 0.25], [0, 7.75, 0.9], [0, 7.78, 1.7]], 0.04, 6).box('plain', -0.14, 7.72, 1.4, 0.14, 7.84, 2.2);
  M.color('#fff0cf').quad('lamp', [-0.12, 7.71, 1.45], [0.12, 7.71, 1.45], [0.12, 7.71, 2.15], [-0.12, 7.71, 2.15]).quad('lamp', [-0.12, 7.71, 2.15], [0.12, 7.71, 2.15], [0.12, 7.71, 1.45], [-0.12, 7.71, 1.45]);
  return [0, 7.7, 1.8];
}
