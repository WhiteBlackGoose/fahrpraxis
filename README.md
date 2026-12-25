# Fahrpraxis

Fahrsimulator im Browser: Autofahren üben in der erfundenen Stadt Gänsefurt, mit deutschem Verkehrsrecht.

**Spielen:** https://fahrpraxis.wbg.gg

- **Sechs Autos** mit eigenem Innenraum, Instrumenten und frei wählbarer Farbe: Renault Logan und BMW M3 E30 (Schaltgetriebe), Audi A4 Avant und Mercedes E 350 (Automatik), Smart fortwo electric drive und Tesla Model 3 (Elektro)
- **17 Lektionen**, von Kupplung und Schalten über die erste Fahrt, Kreisverkehr, Straßenbahn, Einparken, Autobahn und Nachtfahrt bis zur praktischen Prüfung, dazu freie Fahrt
- **Verkehr mit Regeln:** Autos, Busse, Radfahrer, Straßenbahnen und Fußgänger beachten Ampeln, Rechts vor links, Vorfahrt und Zebrastreifen
- **Prüfer:** Verstöße werden sofort erklärt, mit Paragraf und ungefährem Bußgeld
- **Navi** mit Karte und Ansagen, drei Spiegel, Blick zur Seite und nach hinten, Licht, Scheibenwischer
- **Sound:** Motor, Schaltung, Kupplung, Reifen, Regen und Umgebung werden live erzeugt

Die Bußgelder sind gerundete Richtwerte. Das Spiel ersetzt keine Fahrschule.

## Steuerung

| Taste | Funktion |
| --- | --- |
| W / S / A / D oder Pfeile | Gas (etwa ein Drittel), Bremse, Lenken |
| V | Vollgas |
| Umschalt links | Kupplung |
| 1 bis 6, N, R | Gänge, Leerlauf, rückwärts |
| F, R, N, P | Automatik und Elektro: D, R, N, P |
| T, U, Leertaste | Motor, Gurt, Handbremse |
| Q / E, X | Blinker, Warnblinker |
| B, G, O | Abblendlicht, Fernlicht, Wischer |
| J / L, I, K, Maus ziehen | links/rechts, Innenspiegel, hinten, frei umsehen |
| C, M, Komma, H, Tab, Esc | Außenkamera, Karte, Navi-Zoom, Hupe, Tastenübersicht, Pause |

Ein Gamepad funktioniert auch. In den Einstellungen gibt es eine Kupplungshilfe.

## Entwicklung

```sh
npm install
npm run dev       # Entwicklungsserver
npm test          # Fahrphysik, Verkehr, Prüfer und ein Roboter, der Lektionen durchfährt
npm run build     # nach dist/
```

TypeScript, three.js und Vite. Stadt, Schilder und Texturen entstehen im Code; die Autos sind fertige Modelle in `public/cars`. Ein Push auf `main` testet, baut und veröffentlicht den Branch `gh-pages` (GitHub Pages).

- `src/sim` – Fahrphysik, Verkehr, Ampeln, Regeln, Navi, Lektionen (läuft ohne Browser)
- `src/world` – Stadtplan, Straßennetz, Gebäude
- `src/models`, `src/gfx` – Fahrzeuge, Cockpits, Schilder, Himmel, Regen
- `src/audio` – Klangerzeugung und Sprache
- `src/game`, `src/ui` – Spielablauf, Menü, Anzeigen

## Dank

Stimme: [Piper](https://github.com/OHF-Voice/piper1-gpl) mit dem Modell `de_DE-thorsten-medium` (Datensatz von Thorsten Müller, CC0). Schriften: Barlow und Inter (SIL OFL). Automodelle: Denis Petrushin, tedpermana, Tomaso, Peter_D, Daniel Zhabotinsky, wintrez (CC BY 4.0, bearbeitet), Einzelheiten in [CREDITS.md](CREDITS.md).
