export type CarId = 'kiebitz' | 'falke' | 'reiher' | 'bussard' | 'kolibri' | 'albatros';
export type Drive = 'manual' | 'auto' | 'ev';

export interface CarSpec {
  id: CarId; name: string; claim: string; drive: Drive; fuel: 'Benzin' | 'Diesel' | 'Strom'; ps: number; mass: number; wheelR: number; wheelbase: number;
  length: number; width: number; height: number; ratios: number[]; reverse: number; final: number; /** Nm */ torque: [rpm: number, nm: number][];
  idle: number; redline: number; inertia: number; cda: number; grip: number; cylinders: number; maxSteer: number; steerRatio: number;
  colors: { name: string; hex: string }[]; regen?: number; battery?: number; brakeFeel: number; clutchNm?: number;
}

const paint = (...l: [string, string][]) => l.map(([name, hex]) => ({ name, hex }));

export const CARS: CarSpec[] = [
  {
    id: 'kiebitz', name: 'Kiebitz 1.0', claim: 'Der klassische Fahrschulwagen: leicht, übersichtlich, gutmütige Kupplung.', drive: 'manual', fuel: 'Benzin', ps: 75, mass: 1080,
    wheelR: 0.3, wheelbase: 2.45, length: 3.75, width: 1.7, height: 1.49, ratios: [3.65, 1.98, 1.32, 0.98, 0.77], reverse: 3.5, final: 4.1,
    torque: [[500, 88], [1500, 92], [3000, 102], [4500, 100], [6000, 86], [6600, 60]], idle: 850, redline: 6300, inertia: 0.15, cda: 0.68, grip: 0.92, cylinders: 3, maxSteer: 0.66, steerRatio: 15,
    colors: paint(['Signalrot', '#b8231f'], ['Himmelblau', '#5e97c4'], ['Reinweiß', '#eceeee'], ['Minze', '#8fbfa9'], ['Sonnengelb', '#e2ae1f'], ['Graphit', '#3a3f45']), brakeFeel: 0.95, clutchNm: 190,
  },
  {
    id: 'falke', name: 'Falke GT 2.0', claim: 'Sportcoupé mit sechs Gängen. Hängt gierig am Gas, die Kupplung will Gefühl.', drive: 'manual', fuel: 'Benzin', ps: 220, mass: 1340,
    wheelR: 0.325, wheelbase: 2.6, length: 4.35, width: 1.82, height: 1.36, ratios: [3.36, 2.09, 1.47, 1.1, 0.87, 0.72], reverse: 3.2, final: 3.9,
    torque: [[500, 200], [1500, 235], [2500, 310], [4500, 310], [6000, 262], [7000, 200]], idle: 900, redline: 6900, inertia: 0.12, cda: 0.63, grip: 1.05, cylinders: 4, maxSteer: 0.6, steerRatio: 13,
    colors: paint(['Glutorange', '#c9481c'], ['Nachtschwarz', '#14161a'], ['Rennblau', '#1c4fa0'], ['Perlweiß', '#e8e8e4'], ['Giftgrün', '#6aa32a'], ['Purpur', '#5d2650']), brakeFeel: 1.05, clutchNm: 430,
  },
  {
    id: 'reiher', name: 'Reiher Kombi 2.0 D', claim: 'Dieselkombi mit Achtstufenautomatik. Ruhig, lang, viel Drehmoment.', drive: 'auto', fuel: 'Diesel', ps: 150, mass: 1610,
    wheelR: 0.325, wheelbase: 2.85, length: 4.75, width: 1.84, height: 1.48, ratios: [4.7, 3.13, 2.1, 1.67, 1.29, 1, 0.84, 0.67], reverse: 3.3, final: 2.9,
    torque: [[600, 120], [1400, 300], [1800, 350], [3000, 345], [4000, 265], [4700, 150]], idle: 780, redline: 4500, inertia: 0.22, cda: 0.66, grip: 0.95, cylinders: 4, maxSteer: 0.62, steerRatio: 15.5,
    colors: paint(['Tiefblau', '#1d3556'], ['Silber', '#a5abb0'], ['Schiefergrau', '#4a5158'], ['Weiß', '#eceeee'], ['Tannengrün', '#24453a'], ['Bordeaux', '#5c1a24']), brakeFeel: 1,
  },
  {
    id: 'bussard', name: 'Bussard X3.0', claim: 'SUV mit Sechszylinder und hoher Sitzposition. Breit, also Vorsicht beim Einparken.', drive: 'auto', fuel: 'Benzin', ps: 280, mass: 1960,
    wheelR: 0.365, wheelbase: 2.86, length: 4.8, width: 1.92, height: 1.7, ratios: [4.38, 2.86, 1.92, 1.37, 1, 0.82, 0.73], reverse: 3.4, final: 3.3,
    torque: [[600, 170], [1500, 360], [2200, 400], [4500, 395], [6000, 320], [6600, 240]], idle: 720, redline: 6400, inertia: 0.2, cda: 0.88, grip: 0.92, cylinders: 6, maxSteer: 0.62, steerRatio: 16,
    colors: paint(['Kupferbraun', '#6d4128'], ['Obsidian', '#17191c'], ['Alpinweiß', '#eceeee'], ['Waldgrün', '#2c4032'], ['Stahlblau', '#40607e'], ['Sand', '#b5a383']), brakeFeel: 0.98,
  },
  {
    id: 'kolibri', name: 'Kolibri e', claim: 'Kleiner Stromer für die Stadt. Wendig, leise, kräftige Rekuperation.', drive: 'ev', fuel: 'Strom', ps: 95, mass: 1240,
    wheelR: 0.3, wheelbase: 2.5, length: 3.6, width: 1.65, height: 1.53, ratios: [9.2], reverse: 9.2, final: 1,
    torque: [[0, 165], [4000, 165], [12000, 56], [14500, 30]], idle: 0, redline: 14000, inertia: 0.04, cda: 0.7, grip: 0.92, cylinders: 0, maxSteer: 0.72, steerRatio: 14,
    colors: paint(['Lagune', '#2f9c98'], ['Koralle', '#e0705a'], ['Vanille', '#eadfbf'], ['Weiß', '#eceeee'], ['Flieder', '#9a8cc0'], ['Anthrazit', '#34383d']), regen: 2.0, battery: 32, brakeFeel: 0.95,
  },
  {
    id: 'albatros', name: 'Albatros E', claim: 'Elektrische Limousine mit Allrad. Lautlos und sehr schnell: Tacho im Blick behalten.', drive: 'ev', fuel: 'Strom', ps: 340, mass: 2080,
    wheelR: 0.345, wheelbase: 2.95, length: 4.95, width: 1.9, height: 1.44, ratios: [8.6], reverse: 8.6, final: 1,
    torque: [[0, 530], [4500, 530], [12000, 200], [16500, 110]], idle: 0, redline: 16000, inertia: 0.08, cda: 0.52, grip: 1.02, cylinders: 0, maxSteer: 0.62, steerRatio: 14,
    colors: paint(['Mondsilber', '#b9bfc4'], ['Mitternacht', '#111b33'], ['Schwarz', '#101214'], ['Weiß', '#eef0f0'], ['Karmin', '#7c1420'], ['Nebelgrün', '#7d9187']), regen: 1.5, battery: 84, brakeFeel: 1.05,
  },
];
export const carById = (id: CarId) => CARS.find((c) => c.id === id)!;
