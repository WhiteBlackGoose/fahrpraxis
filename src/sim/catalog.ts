/** What the examiner knows: every fault with explanation, paragraph and the usual fine (Bußgeldkatalog, rounded guide values). */
export type FaultId = 'rot' | 'gelbrot' | 'stopp' | 'vorfahrt' | 'rvl' | 'linksabbieger' | 'zebra' | 'fussgaenger' | 'tram' | 'tempo' | 'blinker' | 'blinkerFalsch' | 'kreisBlinker' | 'schulterblick' | 'gegenspur' | 'gehweg' | 'gleis'
  | 'einbahn' | 'verboten' | 'linie' | 'abstand' | 'radabstand' | 'licht' | 'gurt' | 'handbremse' | 'unfall' | 'personenschaden' | 'rempler' | 'sonder' | 'hupe' | 'blinkerAn' | 'langsam' | 'abgewuergt' | 'spur' | 'engstelle' | 'blockiert' | 'fernlicht' | 'getriebe';
export interface Fault { title: string; why: string; law: string; fine: number; flens: number; /** exam points */ points: number; say: string }
export const FAULTS: Record<FaultId, Fault> = {
  rot: { title: 'Rote Ampel überfahren', why: 'Rot heißt: vor der Haltelinie warten, auch wenn die Kreuzung frei aussieht.', law: '§ 37 StVO', fine: 90, flens: 1, points: 10, say: 'Die Ampel war rot! Bei Rot musst du vor der Haltelinie stehen bleiben.' },
  gelbrot: { title: 'Zu früh gestartet', why: 'Rot-Gelb bedeutet nur: gleich wird es grün. Losfahren erst bei Grün.', law: '§ 37 StVO', fine: 10, flens: 0, points: 4, say: 'Warte auf Grün. Rot und Gelb heißt nur: bereit machen.' },
  stopp: { title: 'Stoppschild missachtet', why: 'Am Stoppschild müssen die Räder an der Haltelinie wirklich stillstehen.', law: '§ 8 StVO, Zeichen 206', fine: 10, flens: 0, points: 8, say: 'Am Stoppschild musst du ganz anhalten. Rollen reicht nicht.' },
  vorfahrt: { title: 'Vorfahrt genommen', why: 'Der andere war auf der Vorfahrtstraße und musste wegen dir bremsen.', law: '§ 8 StVO', fine: 100, flens: 1, points: 10, say: 'Du hast jemandem die Vorfahrt genommen.' },
  rvl: { title: 'Rechts vor links missachtet', why: 'Ohne Schilder und Ampel hat Vorfahrt, wer von rechts kommt.', law: '§ 8 StVO', fine: 100, flens: 1, points: 10, say: 'Hier gilt rechts vor links. Der andere hatte Vorfahrt.' },
  linksabbieger: { title: 'Gegenverkehr nicht durchgelassen', why: 'Wer links abbiegt, lässt den Gegenverkehr erst durch.', law: '§ 9 Abs. 3 StVO', fine: 100, flens: 1, points: 10, say: 'Beim Linksabbiegen hat der Gegenverkehr Vorrang.' },
  zebra: { title: 'Am Zebrastreifen nicht gehalten', why: 'Will jemand erkennbar über den Zebrastreifen, fährst du langsam heran und hältst.', law: '§ 26 StVO', fine: 80, flens: 1, points: 10, say: 'Am Zebrastreifen haben Fußgänger Vorrang!' },
  fussgaenger: { title: 'Fußgänger beim Abbiegen übersehen', why: 'Beim Abbiegen haben Fußgänger, die geradeaus über die Straße gehen, Vorrang.', law: '§ 9 Abs. 3 StVO', fine: 140, flens: 1, points: 10, say: 'Achtung, Fußgänger! Beim Abbiegen musst du sie durchlassen.' },
  tram: { title: 'Straßenbahn behindert', why: 'Die Bahn kann nicht ausweichen und bremst schlecht. Lass sie zuerst fahren.', law: '§ 2 Abs. 3, § 9 StVO', fine: 70, flens: 1, points: 10, say: 'Die Straßenbahn musst du durchlassen.' },
  tempo: { title: 'Zu schnell gefahren', why: 'Achte auf Schilder: in der Stadt 50, in der Zone 30.', law: '§ 3 StVO', fine: 30, flens: 0, points: 4, say: 'Du bist zu schnell. Achte auf dein Tempo.' },
  blinker: { title: 'Nicht geblinkt', why: 'Vor jedem Abbiegen und Spurwechsel rechtzeitig und deutlich blinken.', law: '§ 9 Abs. 1, § 7 Abs. 5 StVO', fine: 10, flens: 0, points: 4, say: 'Du hast vergessen zu blinken.' },
  blinkerFalsch: { title: 'Falsch geblinkt', why: 'Dein Blinker zeigte in eine andere Richtung, als du gefahren bist. Andere verlassen sich darauf.', law: '§ 1 Abs. 2 StVO', fine: 10, flens: 0, points: 4, say: 'Dein Blinker hat nicht zur Fahrtrichtung gepasst.' },
  kreisBlinker: { title: 'Im Kreisverkehr falsch geblinkt', why: 'Beim Einfahren nicht blinken, beim Herausfahren rechts blinken.', law: '§ 8 Abs. 1a StVO', fine: 10, flens: 0, points: 3, say: 'Im Kreisverkehr blinkst du nur beim Herausfahren, und zwar rechts.' },
  schulterblick: { title: 'Schulterblick vergessen', why: 'Im toten Winkel verschwinden Radfahrer und sogar Autos. Vor Abbiegen und Spurwechsel kurz zur Seite schauen (J oder L).', law: '§ 9 Abs. 1 StVO', fine: 0, flens: 0, points: 3, say: 'Denk an den Schulterblick.' },
  gegenspur: { title: 'Auf der Gegenfahrbahn', why: 'Es gilt das Rechtsfahrgebot. Links nur kurz, um Hindernisse zu umfahren.', law: '§ 2 Abs. 2 StVO', fine: 40, flens: 0, points: 8, say: 'Du fährst auf der falschen Straßenseite. Bitte rechts fahren!' },
  gehweg: { title: 'Gehweg befahren', why: 'Der Gehweg gehört den Fußgängern.', law: '§ 2 Abs. 1 StVO', fine: 55, flens: 0, points: 6, say: 'Runter vom Gehweg!' },
  gleis: { title: 'Auf dem Gleiskörper gefahren', why: 'Das grüne Gleisbett ist nur für die Straßenbahn.', law: '§ 2 Abs. 1 StVO', fine: 10, flens: 0, points: 6, say: 'Das Gleisbett ist nur für die Straßenbahn.' },
  einbahn: { title: 'Falsch herum in der Einbahnstraße', why: 'Das rote Schild mit weißem Balken verbietet die Einfahrt.', law: '§ 41 StVO, Zeichen 267', fine: 50, flens: 0, points: 10, say: 'Halt! Das ist eine Einbahnstraße, du fährst in die falsche Richtung.' },
  verboten: { title: 'Verbotene Einfahrt', why: 'Hier darf nur die Straßenbahn fahren.', law: '§ 41 StVO, Zeichen 267', fine: 50, flens: 0, points: 8, say: 'Hier darfst du nicht hineinfahren.' },
  linie: { title: 'Durchgezogene Linie überfahren', why: 'Kurz vor der Ampel sind Spurwechsel tabu. Ordne dich früher ein.', law: '§ 41 StVO, Zeichen 295', fine: 10, flens: 0, points: 4, say: 'Die Linie ist durchgezogen. Hier darfst du die Spur nicht mehr wechseln.' },
  abstand: { title: 'Zu dicht aufgefahren', why: 'In der Stadt mindestens eine Sekunde Abstand, außerorts zwei Sekunden oder halber Tacho.', law: '§ 4 StVO', fine: 25, flens: 0, points: 5, say: 'Halte mehr Abstand zum Vordermann.' },
  radabstand: { title: 'Radfahrer zu eng überholt', why: 'Innerorts mindestens 1,5 Meter, außerorts 2 Meter Abstand. Sonst dahinter bleiben.', law: '§ 5 Abs. 4 StVO', fine: 30, flens: 0, points: 8, say: 'Das war zu eng! Beim Überholen von Radfahrern brauchst du eineinhalb Meter Abstand.' },
  licht: { title: 'Ohne Licht gefahren', why: 'Bei Dunkelheit, Dämmerung und starkem Regen Abblendlicht einschalten (Taste B).', law: '§ 17 StVO', fine: 20, flens: 0, points: 5, say: 'Schalte bitte das Abblendlicht ein.' },
  fernlicht: { title: 'Gegenverkehr geblendet', why: 'Fernlicht rechtzeitig abblenden, wenn dir jemand entgegenkommt.', law: '§ 17 Abs. 2 StVO', fine: 20, flens: 0, points: 3, say: 'Bitte abblenden, du blendest den Gegenverkehr.' },
  gurt: { title: 'Nicht angeschnallt', why: 'Erst gurten, dann starten (Taste U).', law: '§ 21a StVO', fine: 30, flens: 0, points: 4, say: 'Du bist nicht angeschnallt!' },
  handbremse: { title: 'Mit angezogener Handbremse gefahren', why: 'Vor dem Anfahren die Handbremse lösen (Leertaste).', law: '', fine: 0, flens: 0, points: 1, say: 'Die Handbremse ist noch angezogen.' },
  unfall: { title: 'Unfall mit einem Fahrzeug', why: 'Vorausschauend fahren, Abstand halten und im Zweifel bremsen.', law: '§ 1 Abs. 2 StVO', fine: 145, flens: 1, points: 20, say: 'Das war ein Unfall! Bleib stehen und atme durch.' },
  personenschaden: { title: 'Person angefahren', why: 'Das darf nie passieren. Runter vom Gas, sobald Menschen am Straßenrand unterwegs sind.', law: '§ 1, § 3 Abs. 2a StVO', fine: 0, flens: 3, points: 50, say: 'Stopp! Du hast jemanden angefahren.' },
  rempler: { title: 'Hindernis gerammt', why: 'Beim Rangieren langsam fahren und in die Spiegel schauen.', law: '§ 1 Abs. 2 StVO', fine: 35, flens: 0, points: 8, say: 'Vorsicht! Du hast etwas gerammt.' },
  sonder: { title: 'Rettungswagen behindert', why: 'Bei Blaulicht und Martinshorn sofort Platz machen: rechts heranfahren, langsam werden.', law: '§ 38 StVO', fine: 240, flens: 2, points: 10, say: 'Mach Platz für den Rettungswagen! Fahr rechts heran.' },
  hupe: { title: 'Unnötig gehupt', why: 'Hupen darfst du innerorts nur bei Gefahr.', law: '§ 16 StVO', fine: 5, flens: 0, points: 1, say: 'Hupen bitte nur bei Gefahr.' },
  blinkerAn: { title: 'Blinker vergessen auszuschalten', why: 'Ein vergessener Blinker verwirrt die anderen.', law: '', fine: 0, flens: 0, points: 1, say: 'Dein Blinker ist noch an.' },
  langsam: { title: 'Verkehr aufgehalten', why: 'Ohne Grund darfst du nicht so langsam fahren, dass du andere behinderst.', law: '§ 3 Abs. 2 StVO', fine: 20, flens: 0, points: 2, say: 'Du kannst ruhig etwas schneller fahren.' },
  abgewuergt: { title: 'Motor abgewürgt', why: 'Kupplung bis zum Schleifpunkt kommen lassen, etwas Gas dazu, dann langsam ganz loslassen.', law: '', fine: 0, flens: 0, points: 1, say: 'Abgewürgt. Macht nichts: Kupplung treten und neu starten.' },
  getriebe: { title: 'Ohne Kupplung geschaltet', why: 'Zum Schalten die Kupplung ganz durchtreten (Umschalt links).', law: '', fine: 0, flens: 0, points: 1, say: 'Zum Schalten musst du die Kupplung ganz durchtreten.' },
  spur: { title: 'Aus der falschen Spur abgebogen', why: 'Die Pfeile auf der Fahrbahn zeigen, wohin du von deiner Spur aus fahren darfst.', law: '§ 41 StVO, Zeichen 297', fine: 10, flens: 0, points: 6, say: 'Von dieser Spur darfst du hier nicht abbiegen. Achte auf die Pfeile.' },
  engstelle: { title: 'Gegenverkehr an der Engstelle behindert', why: 'Das Hindernis ist auf deiner Seite, also wartest du.', law: '§ 6 StVO', fine: 20, flens: 0, points: 6, say: 'An der Engstelle hat der Gegenverkehr Vorrang.' },
  blockiert: { title: 'Kreuzung blockiert', why: 'Fahr erst in die Kreuzung, wenn du sie auch wieder verlassen kannst.', law: '§ 11 StVO', fine: 20, flens: 0, points: 4, say: 'Du blockierst die Kreuzung.' },
};

export const NAV_SAY: Record<string, string> = {
  start: 'Die Route ist berechnet. Bitte dem Straßenverlauf folgen.', neu: 'Die Route wird neu berechnet.', ziel: 'Du hast dein Ziel erreicht.', zielnah: 'In hundert Metern liegt das Ziel auf der rechten Seite.', wenden: 'Bitte wenn möglich wenden.',
  links200: 'In zweihundert Metern links abbiegen.', rechts200: 'In zweihundert Metern rechts abbiegen.', links80: 'Demnächst links abbiegen.', rechts80: 'Demnächst rechts abbiegen.', links0: 'Jetzt links abbiegen.', rechts0: 'Jetzt rechts abbiegen.', gerade: 'An der Kreuzung geradeaus fahren.',
  kreis1: 'Im Kreisverkehr die erste Ausfahrt nehmen.', kreis2: 'Im Kreisverkehr die zweite Ausfahrt nehmen.', kreis3: 'Im Kreisverkehr die dritte Ausfahrt nehmen.', kreis4: 'Einmal um den Kreisverkehr herum fahren.',
};
/** Spoken lines of the clutch lesson. */
export const CLUTCH_SAY: Record<string, string> = {
  hallo: 'Hallo! Heute lernst du, wie man kuppelt und schaltet. Schnall dich bitte zuerst an.',
  treten: 'Tritt die Kupplung und halte sie. Jetzt sind Motor und Räder voneinander getrennt.',
  lassen: 'Und wieder loslassen. Jetzt sind sie verbunden.',
  leerlauf: 'Gib kurz Gas. Der Motor dreht hoch, aber das Auto bleibt stehen. Das ist der Leerlauf.',
  erst: 'Merk dir: Erst die Kupplung drücken, dann schalten.',
  gas: 'Jetzt ganz sanft Gas geben. Die Kupplung bleibt noch getreten.',
  schleif: 'Und jetzt die Kupplung loslassen, während du das Gas hältst. Das Auto rollt sanft an.',
  drehzahl: 'Sehr schön, du fährst! Achte auf die Drehzahl. Bei ungefähr zweitausendfünfhundert schaltest du hoch.',
  hoch: 'Zeit zum Hochschalten. Gas weg, Kupplung treten, zweiter Gang, Kupplung loslassen.',
  bremsen: 'Jetzt langsamer werden. Bremse auf ungefähr zwanzig.',
  runter: 'Für wenig Tempo brauchst du einen kleineren Gang. Kupplung treten und zurück in den zweiten.',
  halt: 'Kurz vor dem Anhalten die Kupplung treten, sonst geht der Motor aus.',
  aus: 'Abgewürgt. Das ist nicht schlimm. Leerlauf einlegen und neu starten.',
  allein: 'Super! Und jetzt machst du das Ganze noch einmal allein.',
};
export const COACH_SAY: Record<string, string> = {
  hallo: 'Hallo! Ich bin dein Fahrlehrer. Anschnallen, Spiegel prüfen, Motor starten. Dann geht es los.', gut: 'Sehr gut gemacht!', prima: 'Prima, weiter so.', bestanden: 'Herzlichen Glückwunsch, du hast bestanden!', durchgefallen: 'Das hat leider noch nicht gereicht. Versuch es gleich noch einmal.',
  parken: 'Jetzt parkst du bitte in der markierten Lücke ein. Lass dir Zeit.', bremsen: 'Gefahrenbremsung! Jetzt!', bremsgut: 'Gute Reaktion! So bremst man richtig.', kind: 'Achtung, ein Kind!', kindgut: 'Gut reagiert! Rollt ein Ball auf die Straße, kommt meist ein Kind hinterher.', rettung: 'Hörst du das Martinshorn? Mach bitte Platz.', rettunggut: 'Gut Platz gemacht.', pruefung: 'Willkommen zur praktischen Prüfung. Fahren Sie bitte los, sobald Sie bereit sind.', beschleunigen: 'Beschleunige bitte auf fünfzig. Wenn ich Jetzt sage, bremst du voll.',
};
