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
    id: 'kiebitz', name: 'Renault Logan 1.4', claim: 'Schlicht, robust und übersichtlich, mit gutmütiger Kupplung. Ideal zum Lernen.', drive: 'manual', fuel: 'Benzin', ps: 75, mass: 1050,
    wheelR: 0.31, wheelbase: 2.63, length: 4.25, width: 1.74, height: 1.53, ratios: [3.65, 1.98, 1.32, 0.98, 0.77], reverse: 3.5, final: 4.1,
    torque: [[500, 88], [1500, 92], [3000, 102], [4500, 100], [6000, 86], [6600, 60]], idle: 850, redline: 6300, inertia: 0.15, cda: 0.72, grip: 0.92, cylinders: 4, maxSteer: 0.66, steerRatio: 15,
    colors: paint(['Signalrot', '#b8231f'], ['Himmelblau', '#5e97c4'], ['Reinweiß', '#eceeee'], ['Minze', '#8fbfa9'], ['Sonnengelb', '#e2ae1f'], ['Graphit', '#3a3f45']), brakeFeel: 0.95, clutchNm: 190,
  },
  {
    id: 'falke', name: 'BMW M3 E30', claim: 'Sportlicher Klassiker mit fünf Gängen. Hängt gierig am Gas, die Kupplung will Gefühl.', drive: 'manual', fuel: 'Benzin', ps: 195, mass: 1240,
    wheelR: 0.306, wheelbase: 2.565, length: 4.32, width: 1.68, height: 1.37, ratios: [3.72, 2.4, 1.77, 1.26, 1], reverse: 3.2, final: 3.25,
    torque: [[500, 165], [1500, 195], [3000, 215], [4750, 240], [6750, 205], [7300, 150]], idle: 900, redline: 7000, inertia: 0.12, cda: 0.63, grip: 1.05, cylinders: 4, maxSteer: 0.6, steerRatio: 13,
    colors: paint(['Glutorange', '#c9481c'], ['Nachtschwarz', '#14161a'], ['Rennblau', '#1c4fa0'], ['Perlweiß', '#e8e8e4'], ['Giftgrün', '#6aa32a'], ['Purpur', '#5d2650']), brakeFeel: 1.05, clutchNm: 300,
  },
  {
    id: 'reiher', name: 'Audi A4 Avant 1.9 TDI', claim: 'Dieselkombi mit Fünfstufenautomatik. Ruhig, geräumig, viel Drehmoment.', drive: 'auto', fuel: 'Diesel', ps: 115, mass: 1470,
    wheelR: 0.316, wheelbase: 2.617, length: 4.48, width: 1.73, height: 1.44, ratios: [3.67, 2, 1.41, 1, 0.74], reverse: 3.3, final: 3.3,
    torque: [[600, 110], [1400, 240], [1900, 285], [3000, 262], [4000, 200], [4700, 110]], idle: 780, redline: 4500, inertia: 0.22, cda: 0.66, grip: 0.95, cylinders: 4, maxSteer: 0.62, steerRatio: 15.5,
    colors: paint(['Tiefblau', '#1d3556'], ['Silber', '#a5abb0'], ['Schiefergrau', '#4a5158'], ['Weiß', '#eceeee'], ['Tannengrün', '#24453a'], ['Bordeaux', '#5c1a24']), brakeFeel: 1,
  },
  {
    id: 'bussard', name: 'Mercedes E 350', claim: 'Komfortable Limousine mit Sechszylinder und Siebenstufenautomatik. Lang, also Vorsicht beim Einparken.', drive: 'auto', fuel: 'Benzin', ps: 306, mass: 1730,
    wheelR: 0.339, wheelbase: 2.874, length: 4.88, width: 1.85, height: 1.47, ratios: [4.38, 2.86, 1.92, 1.37, 1, 0.82, 0.73], reverse: 3.4, final: 3.3,
    torque: [[600, 170], [1500, 360], [2200, 400], [4500, 395], [6000, 320], [6600, 240]], idle: 720, redline: 6400, inertia: 0.2, cda: 0.6, grip: 0.92, cylinders: 6, maxSteer: 0.62, steerRatio: 16,
    colors: paint(['Kupferbraun', '#6d4128'], ['Obsidian', '#17191c'], ['Alpinweiß', '#eceeee'], ['Waldgrün', '#2c4032'], ['Stahlblau', '#40607e'], ['Sand', '#b5a383']), brakeFeel: 0.98,
  },
  {
    id: 'kolibri', name: 'Smart fortwo electric drive', claim: 'Winziger Zweisitzer für die Stadt. Passt in jede Lücke, leise, kräftige Rekuperation.', drive: 'ev', fuel: 'Strom', ps: 75, mass: 950,
    wheelR: 0.279, wheelbase: 1.867, length: 2.7, width: 1.56, height: 1.54, ratios: [9.2], reverse: 9.2, final: 1,
    torque: [[0, 130], [4000, 130], [12000, 43], [14500, 24]], idle: 0, redline: 14000, inertia: 0.04, cda: 0.7, grip: 0.92, cylinders: 0, maxSteer: 0.72, steerRatio: 14,
    colors: paint(['Lagune', '#2f9c98'], ['Koralle', '#e0705a'], ['Vanille', '#eadfbf'], ['Weiß', '#eceeee'], ['Flieder', '#9a8cc0'], ['Anthrazit', '#34383d']), regen: 2.0, battery: 17.6, brakeFeel: 0.95,
  },
  {
    id: 'albatros', name: 'Tesla Model 3', claim: 'Elektrische Limousine mit Allrad. Lautlos und sehr schnell: Tacho im Blick behalten.', drive: 'ev', fuel: 'Strom', ps: 340, mass: 1850,
    wheelR: 0.335, wheelbase: 2.875, length: 4.69, width: 1.85, height: 1.44, ratios: [8.6], reverse: 8.6, final: 1,
    torque: [[0, 500], [4500, 500], [12000, 190], [16500, 105]], idle: 0, redline: 16000, inertia: 0.08, cda: 0.52, grip: 1.02, cylinders: 0, maxSteer: 0.62, steerRatio: 14,
    colors: paint(['Mondsilber', '#b9bfc4'], ['Mitternacht', '#111b33'], ['Schwarz', '#101214'], ['Weiß', '#eef0f0'], ['Karmin', '#7c1420'], ['Nebelgrün', '#7d9187']), regen: 1.5, battery: 75, brakeFeel: 1.05,
  },
];
export const carById = (id: CarId) => CARS.find((c) => c.id === id)!;
