// Dienstplan → Apple-Kalender (für die App „Scriptable“)
// Liest die Daten der Dienstplan-Seite (Datei aus dem Teilen-Menü oder Zwischenablage)
// und ersetzt im Kalender nur Termine, die mit dem Namen beginnen, an den Tagen des Plans.
const KALENDER = "Dienst";

const D = s => {
  const [d, t] = String(s).split(" ");
  const [y, m, dd] = d.split("-").map(Number);
  const [h, mi] = (t || "00:00").split(":").map(Number);
  return new Date(y, m - 1, dd, h, mi);
};

async function melden(titel, text) {
  const a = new Alert();
  a.title = titel;
  a.message = text;
  a.addAction("OK");
  await a.present();
}

let txt = null;
if (args.fileURLs && args.fileURLs.length) txt = FileManager.local().readString(args.fileURLs[0]);
else if (args.plainTexts && args.plainTexts.length) txt = args.plainTexts[0];
else txt = Pasteboard.paste();

let data = null;
try { data = JSON.parse(txt); } catch (e) { data = null; }

if (!data || !Array.isArray(data.tage)) {
  await melden("Keine Dienstplan-Daten", "Auf der Dienstplan-Seite zuerst „Datei an Kurzbefehl senden“ oder „Stattdessen kopieren“ tippen.");
} else {
  let cal;
  try { cal = await Calendar.forEventsByTitle(KALENDER); }
  catch (e) { cal = await Calendar.createForEvents(KALENDER); }

  const name = String(data.name || "").trim();
  const istMeiner = t => !name || t === name || t.startsWith(name + " ");

  let weg = 0, neu = 0;
  for (const tag of data.tage) {
    const von = D(tag.von), bis = D(tag.bis);
    const evs = await CalendarEvent.between(von, bis, [cal]);
    for (const e of evs) {
      if (e.startDate >= von && e.startDate <= bis && istMeiner(e.title || "")) { await e.remove(); weg++; }
    }
  }
  for (const t of data.termine || []) {
    const e = new CalendarEvent();
    e.calendar = cal; e.title = t.titel;
    e.startDate = D(t.start); e.endDate = D(t.ende);
    if (t.notiz) e.notes = t.notiz;
    await e.save(); neu++;
  }
  for (const t of data.ganztags || []) {
    const e = new CalendarEvent();
    e.calendar = cal; e.title = t.titel; e.isAllDay = true;
    e.startDate = D(t.start); e.endDate = D(t.start);
    if (t.notiz) e.notes = t.notiz;
    await e.save(); neu++;
  }
  await melden("Dienstplan eingetragen", `${neu} Termine eingetragen, ${weg} alte ersetzt (Kalender „${KALENDER}“).`);
}
Script.complete();
