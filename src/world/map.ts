/** The town of Gänsefurt: nodes and streets. Metres, x east, z south. */
import type { P2 } from '../sim/path';

export type NodeKind = 'signal' | 'priority' | 'rvl' | 'roundabout' | 'plain' | 'end';
export type RoadClass = 'allee' | 'haupt' | 'ring' | 'wohn' | 'einbahn' | 'tramstr' | 'land' | 'gleis';

export interface RoadProfile {
  lanes: number; laneW: number; median: number; walk: number; limit: number; tram: boolean; oneway: boolean;
}
export const PROFILES: Record<RoadClass, RoadProfile> = {
  allee: { lanes: 2, laneW: 3.25, median: 7, walk: 4, limit: 50, tram: true, oneway: false },
  haupt: { lanes: 1, laneW: 3.5, median: 0, walk: 3.2, limit: 50, tram: false, oneway: false },
  ring: { lanes: 2, laneW: 3.3, median: 0, walk: 3, limit: 70, tram: false, oneway: false },
  wohn: { lanes: 1, laneW: 3, median: 0, walk: 2.6, limit: 30, tram: false, oneway: false },
  einbahn: { lanes: 1, laneW: 3.8, median: 0, walk: 3.4, limit: 30, tram: false, oneway: true },
  tramstr: { lanes: 1, laneW: 3.4, median: 0, walk: 4.4, limit: 30, tram: true, oneway: false },
  land: { lanes: 1, laneW: 3.5, median: 0, walk: 1.6, limit: 100, tram: false, oneway: false },
  gleis: { lanes: 0, laneW: 0, median: 7, walk: 2, limit: 50, tram: true, oneway: false },
};

export interface NodeDef { id: string; x: number; z: number; kind: NodeKind; stop?: string[]; main?: [string, string] }
/** main: ids of the two neighbour nodes whose street has priority; stop: neighbours whose arm gets a stop sign (others yield). */
export const NODES: NodeDef[] = [
  { id: 'A1', x: -410, z: -285, kind: 'plain' },
  { id: 'A1b', x: -328, z: -300, kind: 'priority', main: ['A1', 'A2'] },
  { id: 'A2', x: -238, z: -306, kind: 'priority', main: ['A1b', 'A3'] },
  { id: 'A3', x: -78, z: -300, kind: 'signal' },
  { id: 'A4', x: 92, z: -292, kind: 'priority', main: ['A3', 'A5'], stop: ['B4'] },
  { id: 'A5', x: 262, z: -300, kind: 'priority', main: ['A4', 'A6'] },
  { id: 'A6', x: 412, z: -280, kind: 'plain' },
  { id: 'B1', x: -424, z: -158, kind: 'priority', main: ['A1', 'C1'] },
  { id: 'M1', x: -330, z: -164, kind: 'rvl' },
  { id: 'B2', x: -240, z: -160, kind: 'rvl' },
  { id: 'M2', x: -160, z: -162, kind: 'rvl' },
  { id: 'B3', x: -84, z: -156, kind: 'priority', main: ['A3', 'M5'] },
  { id: 'B4', x: 90, z: -150, kind: 'rvl' },
  { id: 'B5', x: 256, z: -158, kind: 'roundabout' },
  { id: 'B6', x: 424, z: -150, kind: 'priority', main: ['A6', 'C6'] },
  { id: 'M4', x: -246, z: -82, kind: 'rvl' },
  { id: 'M3', x: -164, z: -80, kind: 'rvl' },
  { id: 'M5', x: -82, z: -80, kind: 'priority', main: ['B3', 'C3'] },
  { id: 'C0', x: -540, z: 14, kind: 'end' },
  { id: 'C1', x: -424, z: 8, kind: 'signal' },
  { id: 'C2', x: -240, z: 0, kind: 'signal' },
  { id: 'C3', x: -80, z: -4, kind: 'signal' },
  { id: 'C4', x: 92, z: 0, kind: 'signal' },
  { id: 'C5', x: 260, z: 10, kind: 'signal' },
  { id: 'C6', x: 422, z: 16, kind: 'signal' },
  { id: 'C7', x: 540, z: 20, kind: 'end' },
  { id: 'D1', x: -416, z: 138, kind: 'priority', main: ['C1', 'E1'], stop: ['D2'] },
  { id: 'D2', x: -244, z: 134, kind: 'rvl' },
  { id: 'D3', x: -80, z: 132, kind: 'roundabout' },
  { id: 'D4', x: 96, z: 138, kind: 'rvl' },
  { id: 'D5', x: 262, z: 140, kind: 'priority', main: ['C5', 'E5'], stop: ['D4', 'D6'] },
  { id: 'D6', x: 414, z: 146, kind: 'priority', main: ['C6', 'E6'] },
  { id: 'E1', x: -400, z: 262, kind: 'plain' },
  { id: 'E2', x: -236, z: 276, kind: 'priority', main: ['E1', 'E3'] },
  { id: 'E3', x: -76, z: 268, kind: 'signal' },
  { id: 'E4', x: 98, z: 272, kind: 'priority', main: ['E3', 'E5'], stop: ['D4'] },
  { id: 'E5', x: 264, z: 276, kind: 'roundabout' },
  { id: 'E6', x: 398, z: 262, kind: 'plain' },
  { id: 'L1', x: 272, z: 366, kind: 'plain' },
  { id: 'L2', x: -232, z: 372, kind: 'plain' },
  // straight practice road, far away from the town
  { id: 'U1', x: -1300, z: -1300, kind: 'end' },
  { id: 'U2', x: 1300, z: -1300, kind: 'end' },
];

export interface EdgeDef {
  a: string; b: string; cls: RoadClass; name: string; via?: P2[]; limit?: number;
  /** parking bays on [right side of a→b, left side] */ park?: [boolean, boolean];
  zebra?: number[]; trees?: boolean; works?: boolean; practice?: boolean; school?: boolean; tramstop?: number; use?: 'stadt' | 'wohnen' | 'villen' | 'markt' | 'gewerbe' | 'feld';
}
const P: [boolean, boolean] = [true, true];
export const EDGES: EdgeDef[] = [
  // Nordring
  { a: 'A1', b: 'A1b', cls: 'ring', name: 'Nordring', use: 'wohnen' },
  { a: 'A1b', b: 'A2', cls: 'ring', name: 'Nordring', use: 'wohnen' },
  { a: 'A2', b: 'A3', cls: 'ring', name: 'Nordring', use: 'gewerbe', via: [{ x: -160, z: -312 }], trees: true },
  { a: 'A3', b: 'A4', cls: 'ring', name: 'Nordring', use: 'gewerbe', trees: true },
  { a: 'A4', b: 'A5', cls: 'ring', name: 'Nordring', use: 'gewerbe', trees: true },
  { a: 'A5', b: 'A6', cls: 'ring', name: 'Nordring', use: 'wohnen' },
  // Weststraße / Oststraße
  { a: 'A1', b: 'B1', cls: 'haupt', name: 'Weststraße', use: 'wohnen', trees: true },
  { a: 'B1', b: 'C1', cls: 'haupt', name: 'Weststraße', use: 'stadt', park: [true, false] },
  { a: 'C1', b: 'D1', cls: 'haupt', name: 'Weststraße', use: 'stadt', park: [false, true] },
  { a: 'D1', b: 'E1', cls: 'haupt', name: 'Weststraße', use: 'wohnen', trees: true },
  { a: 'A6', b: 'B6', cls: 'haupt', name: 'Bahnhofstraße', use: 'wohnen', trees: true },
  { a: 'B6', b: 'C6', cls: 'haupt', name: 'Bahnhofstraße', use: 'stadt', zebra: [0.5] },
  { a: 'C6', b: 'D6', cls: 'haupt', name: 'Bahnhofstraße', use: 'stadt', park: [true, false] },
  { a: 'D6', b: 'E6', cls: 'haupt', name: 'Bahnhofstraße', use: 'wohnen', trees: true },
  // Wohnviertel Nordwest (Tempo-30-Zone, rechts vor links)
  { a: 'B1', b: 'M1', cls: 'wohn', name: 'Amselweg', use: 'villen', park: [true, false] },
  { a: 'M1', b: 'B2', cls: 'wohn', name: 'Amselweg', use: 'villen', park: [false, true] },
  { a: 'B2', b: 'M2', cls: 'wohn', name: 'Amselweg', use: 'wohnen', park: P },
  { a: 'M2', b: 'B3', cls: 'wohn', name: 'Amselweg', use: 'wohnen', park: [true, false] },
  { a: 'A1b', b: 'M1', cls: 'wohn', name: 'Drosselgasse', use: 'villen', park: [true, false], via: [{ x: -322, z: -232 }] },
  { a: 'A2', b: 'B2', cls: 'wohn', name: 'Schillerstraße', use: 'wohnen', park: P },
  { a: 'B2', b: 'M4', cls: 'wohn', name: 'Schillerstraße', use: 'wohnen', park: [true, false] },
  { a: 'M4', b: 'C2', cls: 'wohn', name: 'Schillerstraße', use: 'stadt', park: [true, false] },
  { a: 'M2', b: 'M3', cls: 'wohn', name: 'Finkenweg', use: 'wohnen', park: [false, true] },
  { a: 'M4', b: 'M3', cls: 'wohn', name: 'Meisenweg', use: 'wohnen', park: [true, false] },
  { a: 'M3', b: 'M5', cls: 'wohn', name: 'Meisenweg', use: 'wohnen', park: [false, true] },
  // Goethestraße
  { a: 'A3', b: 'B3', cls: 'haupt', name: 'Goethestraße', use: 'stadt', park: P, trees: true },
  { a: 'B3', b: 'M5', cls: 'haupt', name: 'Goethestraße', use: 'stadt', park: [true, false] },
  { a: 'M5', b: 'C3', cls: 'haupt', name: 'Goethestraße', use: 'stadt' },
  { a: 'C3', b: 'D3', cls: 'haupt', name: 'Goethestraße', use: 'stadt', park: [true, false], zebra: [0.8] },
  { a: 'D3', b: 'E3', cls: 'haupt', name: 'Goethestraße', use: 'stadt', park: P, trees: true },
  // Schulviertel Nordost
  { a: 'A4', b: 'B4', cls: 'wohn', name: 'Gartenstraße', use: 'wohnen', park: P },
  { a: 'B4', b: 'C4', cls: 'wohn', name: 'Gartenstraße', use: 'stadt', park: [true, false] },
  { a: 'B3', b: 'B4', cls: 'wohn', name: 'Schulstraße', use: 'wohnen', park: [false, true], zebra: [0.62], school: true, via: [{ x: 6, z: -164 }] },
  { a: 'B4', b: 'B5', cls: 'wohn', name: 'Schulstraße', use: 'wohnen', park: [true, false], trees: true },
  { a: 'A5', b: 'B5', cls: 'haupt', name: 'Parkstraße', use: 'wohnen', trees: true },
  { a: 'B5', b: 'C5', cls: 'haupt', name: 'Parkstraße', use: 'stadt', park: P, zebra: [0.2] },
  { a: 'B5', b: 'B6', cls: 'haupt', name: 'Ulmenstraße', use: 'wohnen', park: [true, false], trees: true },
  // Lindenallee mit Straßenbahn
  { a: 'C0', b: 'C1', cls: 'gleis', name: 'Betriebsgleis', use: 'feld' },
  { a: 'C1', b: 'C2', cls: 'allee', name: 'Lindenallee', use: 'stadt', trees: true, tramstop: 0.55 },
  { a: 'C2', b: 'C3', cls: 'allee', name: 'Lindenallee', use: 'stadt', trees: true },
  { a: 'C3', b: 'C4', cls: 'tramstr', name: 'Hauptstraße', use: 'markt', tramstop: 0.5 },
  { a: 'C4', b: 'C5', cls: 'tramstr', name: 'Hauptstraße', use: 'stadt' },
  { a: 'C5', b: 'C6', cls: 'allee', name: 'Bahnhofsallee', use: 'stadt', trees: true, tramstop: 0.5 },
  { a: 'C6', b: 'C7', cls: 'gleis', name: 'Betriebsgleis', use: 'feld' },
  // Altstadt / Süden
  { a: 'C2', b: 'D2', cls: 'wohn', name: 'Mühlenstraße', use: 'stadt', park: P },
  { a: 'D1', b: 'D2', cls: 'wohn', name: 'Rosenweg', use: 'wohnen', park: [true, false], via: [{ x: -330, z: 146 }] },
  { a: 'D2', b: 'D3', cls: 'wohn', name: 'Marktstraße', use: 'stadt', park: [false, true] },
  { a: 'D3', b: 'D4', cls: 'wohn', name: 'Marktstraße', use: 'markt', park: [true, false], zebra: [0.5] },
  { a: 'D4', b: 'D5', cls: 'wohn', name: 'Marktstraße', use: 'stadt', park: P },
  { a: 'D5', b: 'D6', cls: 'wohn', name: 'Kirchweg', use: 'wohnen', park: [true, false], via: [{ x: 338, z: 134 }] },
  { a: 'C4', b: 'D4', cls: 'einbahn', name: 'Brunnengasse', use: 'markt', park: [true, false] },
  { a: 'D4', b: 'E4', cls: 'wohn', name: 'Brunnengasse', use: 'stadt', park: [false, true] },
  { a: 'D2', b: 'E2', cls: 'wohn', name: 'Mühlenstraße', use: 'wohnen', park: P },
  { a: 'C5', b: 'D5', cls: 'haupt', name: 'Parkstraße', use: 'stadt', park: [false, true] },
  { a: 'D5', b: 'E5', cls: 'haupt', name: 'Parkstraße', use: 'stadt', trees: true },
  // Südring
  { a: 'E1', b: 'E2', cls: 'haupt', name: 'Südring', use: 'wohnen', trees: true },
  { a: 'E2', b: 'E3', cls: 'haupt', name: 'Südring', use: 'gewerbe', trees: true, via: [{ x: -156, z: 266 }] },
  { a: 'E3', b: 'E4', cls: 'haupt', name: 'Südring', use: 'gewerbe', works: true },
  { a: 'E4', b: 'E5', cls: 'haupt', name: 'Südring', use: 'gewerbe', trees: true },
  { a: 'E5', b: 'E6', cls: 'haupt', name: 'Südring', use: 'wohnen', trees: true },
  // Landstraße
  { a: 'E5', b: 'L1', cls: 'land', name: 'Seestraße', use: 'feld', limit: 50 },
  { a: 'L1', b: 'L2', cls: 'land', name: 'Landstraße 27', use: 'feld', limit: 100, via: [{ x: 250, z: 470 }, { x: 110, z: 520 }, { x: -40, z: 480 }, { x: -170, z: 500 }, { x: -240, z: 440 }], trees: true },
  { a: 'L2', b: 'E2', cls: 'land', name: 'Seestraße', use: 'feld', limit: 50 },
  { a: 'U1', b: 'U2', cls: 'land', name: 'Übungsstraße', use: 'feld', limit: 70, practice: true },
];
