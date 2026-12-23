#!/usr/bin/env node
/* Baut aus den Quellen die Einzeldatei index.html (eine Datei, keine externen Anfragen).

   Aufruf:  node bauen.mjs            (baut index.html im Projektordner)
            node bauen.mjs --pruefen  (nur prüfen, nichts schreiben)

   Quelle:  quelle/app.template.html   Gerüst mit Platzhaltern
            quelle/schriften.css       eingebettete Schriften (data:-URLs)
            quelle/stil.css            Gestaltung
            quelle/teile/01..02        Daten und Textwerkzeuge (ohne Browser, hier auch geprüft)
            quelle/module/<id>.js      ein Kapitel je Datei (steht zwischen Teil 2 und Teil 4)
            quelle/teile/04..11        Browser-Teile (Kern, Aufgaben, Avatar, Seiten, Trainer, Eltern, Start)

   Hier gibt es KEINE Verschlüsselung und keine
   Freigabe-Codes: Die Seite ist öffentlich und ohne Passwort. Die Kapitel stehen im Klartext in der Datei. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const Q = path.join(ROOT, 'quelle');
const lies = (...p) => fs.readFileSync(path.join(Q, ...p), 'utf8');
const nurPruefen = process.argv.includes('--pruefen');

const teile = fs.readdirSync(path.join(Q, 'teile')).filter(f => f.endsWith('.js')).sort();
const teileA = teile.filter(f => /^0[1-3]/.test(f)), teileB = teile.filter(f => !/^0[1-3]/.test(f));
const module = THEMEN_IDS();
function THEMEN_IDS() { return fs.readdirSync(path.join(Q, 'module')).filter(f => f.endsWith('.js')).sort(); }
const kopf = f => `/* ===== ${f} ===== */\n`;
const codeA = teileA.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');
const codeM = module.map(f => `{\n${kopf('module/' + f)}${lies('module', f)}\n}\n`).join('\n');
const codeB = teileB.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');

/* ---------- Prüfung: Daten, Module und Prüfregeln in Node ausführen ------------------------------------------------- */
const fehler = [];
const ctx = vm.createContext({});
const probe = codeA + '\n' + codeM + `
globalThis.__R = { THEMEN, BY, VERBEN, ttsText, hoerStuecke, pruefeAntwort, alternativen, grundform, kartenEinzeln, istSynonym, deutscheFormen, formAlternativen, formSprechen };`;
try { vm.runInContext(probe, ctx, { filename: 'teile+module' }); }
catch (e) { console.error('Fehler beim Ausführen von Daten und Modulen:\n', e.stack.split('\n').slice(0, 6).join('\n')); process.exit(1); }
const { THEMEN, BY, VERBEN, ttsText, hoerStuecke, pruefeAntwort, alternativen, kartenEinzeln, istSynonym, deutscheFormen, formAlternativen, formSprechen } = ctx.__R;

let aufgaben = 0, karten = 0;
const TYPEN = {};
for (const t of THEMEN) {
  if (!t.pool) { console.log(`  ${t.id}: noch ohne Kapitel (Kommt bald)`); continue; }
  const f = m => fehler.push(`${t.id}: ${m}`);
  if (!Array.isArray(t.inhalt) || !t.inhalt.length) f('inhalt fehlt');
  if (!t.merke) f('merke fehlt');
  if (!t.fehler) f('fehler (Typischer Fehler) fehlt');
  if (!t.eltern) f('eltern (Hinweise für Lernpartner:in) fehlt');
  if (t.pool.length < 25) f(`nur ${t.pool.length} Aufgaben (mindestens 25)`);
  if (!t.karten || kartenEinzeln(t.karten).length < 24) f(`nur ${kartenEinzeln(t.karten).length} Abfragekarten (mindestens 24)`);
  (t.karten || []).forEach(([it, de], i) => { if (!it || !de) f(`Karte ${i + 1} unvollständig`); });
  karten += (t.karten || []).length;
  const typen = new Set(t.pool.map(x => x.t + (x.audio ? '+audio' : '')));
  for (const need of ['auswahl', 'luecke', 'zuordnen', 'anklicken', 'sortieren', 'auswahl+audio', 'luecke+audio']) if (!typen.has(need)) f('Aufgabentyp fehlt: ' + need);
  t.pool.forEach((x, i) => {
    const w = m => f(`Aufgabe ${i + 1} (${x.t}): ${m}`);
    TYPEN[x.t] = (TYPEN[x.t] || 0) + 1;
    if (!x.frage) w('Frage fehlt');
    if (!x.erkl) w('Erklärung fehlt');
    if (x.t === 'auswahl') {
      if (!Number.isInteger(x.ok) || x.ok < 0 || x.ok >= x.opt.length) w('ok außerhalb der Optionen');
      if (new Set(x.opt).size !== x.opt.length) w('doppelte Optionen');
      if (x.opt.length < 3) w('weniger als 3 Optionen');
    } else if (x.t === 'luecke') {
      if (!x.diktat && (x.satz.match(/___/g) || []).length !== 1) w('genau eine Lücke ___ nötig');
      if (!x.ok.length || x.ok.some(o => !String(o).trim())) w('Lösung fehlt');
      if (x.diktat && !x.audio) w('Diktat ohne audio');
      /* die Lösung muss sich selbst als richtig erkennen und ein fehlender Akzent muss „fast“ ergeben */
      const r = pruefeAntwort(x.ok[0], x.ok, x.cs); if (r.stufe !== 'richtig') w('Lösung wird nicht als richtig erkannt');
    } else if (x.t === 'zuordnen') {
      if (x.items.length < 3) w('zu wenige Einträge');
      if (x.items.some(([, k]) => !Number.isInteger(k) || k < 0 || k >= x.kat.length)) w('Kategorie-Nummer ungültig');
      if (new Set(x.items.map(i => i[1])).size < 2) w('nur eine Kategorie benutzt');
    } else if (x.t === 'anklicken') {
      if (!x.items.some(i => i.ok)) w('keine richtigen Wörter markiert');
      if (x.items.every(i => i.ok)) w('alles markiert');
    } else if (x.t === 'sortieren') {
      if (x.items.length < 3) w('zu wenige Teile');
      if (new Set(x.items).size !== x.items.length) w('doppelte Teile (Reihenfolge nicht eindeutig)');
    } else if (x.t === 'hoeren') {
      if (!x.zeilen || !x.zeilen.length || x.zeilen.map(z => z.text).join(' ').length < 120) w('Hörtext zu kurz (mindestens etwa 120 Zeichen)');
      if (!x.fragen || x.fragen.length < 3) w('mindestens 3 Fragen');
      (x.fragen || []).forEach((q, k) => {
        if (!q.frage) w(`Frage ${k + 1}: Text fehlt`);
        if (!Number.isInteger(q.ok) || q.ok < 0 || q.ok >= q.opt.length) w(`Frage ${k + 1}: ok außerhalb der Optionen`);
        if (new Set(q.opt).size !== q.opt.length) w(`Frage ${k + 1}: doppelte Optionen`);
        if (q.opt.length < 3) w(`Frage ${k + 1}: weniger als 3 Optionen`);
      });
      (x.zeilen || []).forEach((z, k) => { if (!z.text || !/[a-zàèéìòù]/i.test(z.text)) w(`Zeile ${k + 1}: kein Text`); });
    } else w('unbekannter Typ');
    if (x.audio && !/[a-zàèéìòù]/i.test(x.audio)) w('audio ohne Text');
  });
  aufgaben += t.pool.length;
}
/* Freiwillige Zusatzaufgaben: Aufbau prüfen (etwa ein Viertel der Kapitel) */
{
  const mitZ = THEMEN.filter(t => t.zusatz);
  for (const t of mitZ) {
    const z = t.zusatz, f = m => fehler.push(`${t.id}: Zusatzaufgabe: ${m}`);
    if (!z.titel) f('Titel fehlt');
    if (!Array.isArray(z.faecher) || !z.faecher.length) f('Fächer fehlen');
    if (!z.html || z.html.length < 1500) f('Text zu kurz');
    if (!/Idee A/.test(z.html) || !/Idee B/.test(z.html)) f('Idee A und Idee B fehlen');
    if (/undefined|\[object/.test(z.html)) f('fehlerhafter Platzhalter im Text');
  }
  const verf = THEMEN.filter(t => t.pool).length;
  console.log(`  Zusatzaufgaben: ${mitZ.length} von ${verf} Kapiteln (${mitZ.map(t => t.id).join(', ')})`);
  if (mitZ.length > Math.ceil(verf / 3)) fehler.push('Zusatzaufgaben: mehr als ein Drittel der Kapitel (gewünscht ist ein Viertel bis ein Fünftel)');
}
/* Vorlese-Prüfung: Alles, was eine Stimme liest, darf nach der Aufbereitung nur Buchstaben, Ziffern und einfache Satzzeichen enthalten */
const sprechOk = s => /^[\p{L}\p{N}\s’'.,!?;:\-–]+$/u.test(ttsText(s));
for (const t of THEMEN) {
  if (!t.pool) continue;
  const htmlAlle = (t.inhalt || []).map(x => x.html).join('') + (t.merke || '') + (t.fehler || '') + (t.eltern || '') + (t.zusatz ? t.zusatz.html : '');
  for (const m of htmlAlle.matchAll(/data-sp="([^"]*)"/g)) { const sp = m[1].replace(/&quot;/g, '"'); if (!sprechOk(sp)) fehler.push(`${t.id}: Vorlesetext enthält Zeichen, die falsch gelesen würden: „${sp}“`); }
  (t.karten || []).forEach(([it]) => { if (!sprechOk(it)) fehler.push(`${t.id}: Karte „${it}“ enthält Zeichen, die falsch gelesen würden`); });
  t.pool.forEach((x, i) => {
    if (x.audio && !sprechOk(x.audio)) fehler.push(`${t.id}: Aufgabe ${i + 1}: audio „${x.audio}“ enthält Zeichen, die falsch gelesen würden`);
    if (x.diktat && x.ok[0] !== x.audio) fehler.push(`${t.id}: Aufgabe ${i + 1}: Diktat-Lösung weicht vom gesprochenen Text ab`);
    if (x.t === 'anklicken' && x.items.some(it => /\*/.test(it.x))) fehler.push(`${t.id}: Aufgabe ${i + 1}: Stern im Wort (Markierung falsch gesetzt)`);
    if (x.t === 'luecke' && !x.diktat && /\s[.,]/.test(x.satz.replace(/___\s/g, '___'))) fehler.push(`${t.id}: Aufgabe ${i + 1}: Leerzeichen vor Satzzeichen im Satz`);
  });
}
const norm = x => x.toLowerCase().replace(/[’‘`´]/g, "'");
for (const v of VERBEN) {
  if (!deutscheFormen(v)) fehler.push(`Verb ${v.inf} (${v.zeit}): deutsche Formen fehlen in DE_VERB`);
  if (v.formen.length !== 6 || v.bsp.length !== 6) fehler.push(`Verb ${v.inf}: 6 Formen und 6 Beispielsätze nötig`);
  v.formen.forEach((f, i) => { if (!v.bsp[i] || !norm(v.bsp[i]).includes(norm(f))) fehler.push(`Verb ${v.inf} (${v.zeit}): Beispielsatz ${i + 1} „${v.bsp[i]}“ enthält die Form „${f}“ nicht`); });
  if (!BY[v.ab]) fehler.push(`Verb ${v.inf}: Kapitel ${v.ab} (ab) gibt es nicht`);
  v.formen.forEach((f, i) => { if (pruefeAntwort(formSprechen(f), formAlternativen(f, i)).stufe !== 'richtig') fehler.push(`Verb ${v.inf} (${v.zeit}): Form „${f}“ wird nicht als richtig erkannt`); });
}
for (const t of THEMEN) for (const v of t.voraus) if (!BY[v]) fehler.push(`${t.id}: voraus „${v}“ gibt es nicht`);
const doppelt = VERBEN.map(v => v.id).filter((x, i, a) => a.indexOf(x) !== i); if (doppelt.length) fehler.push('Doppelte Verb-IDs: ' + doppelt.join(', '));
/* Jede Vokabelkarte muss in beiden Richtungen mit ihrer eigenen Lösung als richtig zählen */
for (const t of THEMEN) for (const [it, de] of kartenEinzeln(t.karten)) {
  if (pruefeAntwort(it, alternativen(it, 'it')).stufe !== 'richtig') fehler.push(`${t.id}: Karte „${it}“ wird nicht als richtig erkannt`);
  if (pruefeAntwort(de, alternativen(de, 'de'), false, true).stufe !== 'richtig') fehler.push(`${t.id}: Karte „${de}“ wird nicht als richtig erkannt`);
}
/* Selbsttest der toleranten Prüfung */
const T = (e, l, soll, was) => { const r = pruefeAntwort(e, l); if (r.stufe !== soll || (was && r.was !== was)) fehler.push(`Prüfregel: „${e}“ gegen „${l}“ ergab ${r.stufe}/${r.was}, erwartet ${soll}`); };
T('perche', 'perché', 'fast', 'akzent'); T('perchè', 'perché', 'fast', 'akzent'); T('PERCHÉ', 'perché', 'richtig'); T('  come stai. ', 'Come stai?', 'richtig'); T('citta', 'città', 'fast', 'akzent');
T('lamico', 'l’amico', 'fast', 'apostroph'); T('l amico', 'l’amico', 'fast', 'apostroph'); T("l'amico", 'l’amico', 'richtig'); T('', 'ciao', 'falsch'); T('salve', 'ciao', 'falsch');
for (const [e, w] of [['il gelato', 'gelato'], ['lo zaino', 'zaino'], ['l’amica', 'amica'], ['un’amica', 'amica'], ['gli amici', 'amici'], ['uno studente', 'studente'], ['i libri', 'libri'], ['le penne', 'penne']])
  if (pruefeAntwort(w, alternativen(e, 'it')).stufe !== 'richtig') fehler.push(`alternativen(): Artikel bei „${e}“ nicht entfernt`);
if (alternativen('lettera / Brief', 'it').includes('ttera')) fehler.push('alternativen(): „le“ in „lettera“ fälschlich entfernt');
if (!istSynonym('salve', 'buongiorno', 'guten Tag', 'it', [])) fehler.push('istSynonym(): salve/buongiorno nicht erkannt');
if (ttsText('il bambino / la bambina → die Kinder') !== 'il bambino, la bambina, die Kinder') fehler.push('ttsText(): Schrägstrich oder Pfeil nicht bereinigt: ' + ttsText('il bambino / la bambina → die Kinder'));
if (fehler.length) { console.error('PRÜFUNG FEHLGESCHLAGEN:\n - ' + fehler.join('\n - ')); process.exit(1); }
console.log(`Prüfung bestanden: ${THEMEN.filter(t => t.pool).length} Kapitel, ${aufgaben} Aufgaben (${Object.entries(TYPEN).map(([k, n]) => k + ' ' + n).join(', ')}), ${karten} Abfragekarten, ${VERBEN.length} Verben.`);
if (nurPruefen) process.exit(0);

/* ---------- Zusammenbauen -------------------------------------------------------------------------------------------- */
let html = lies('app.template.html');
const setze = (marke, text) => { if (!html.includes(marke)) throw new Error('Marke fehlt: ' + marke); html = html.replace(marke, () => text); };
setze('/*SCHRIFTEN*/', lies('schriften.css'));
setze('/*STIL*/', lies('stil.css'));
setze('/*TEILE-A*/', codeA);
setze('/*MODULE-DATEN*/', codeM);
/* Lizenztexte der eingebetteten Schriften gehen mit jeder Kopie der Seite mit (Anzeige unter Datenschutz und Offenlegung) */
const lizenz = f => fs.readFileSync(new URL('./lizenzen/' + f, import.meta.url), 'utf8');
const LIZENZEN = [['Fira Sans: SIL Open Font License 1.1', lizenz('OFL-FiraSans.txt')], ['Ubuntu: Ubuntu Font Licence 1.0', lizenz('UFL-Ubuntu.txt')]];
setze('/*TEILE-B*/', `const LIZENZEN = ${JSON.stringify(LIZENZEN)};\n` + codeB);
/* Sicherheitsnetz: keine externen Adressen im Programm außer den zwei Links der Datenschutzseite und dem Claude-Link */
const extern = [...new Set(html.match(/https?:\/\/[^\s"'`)<]+/g) || [])].filter(u => !/^https:\/\/(docs\.github\.com|www\.dsb\.gv\.at|claude\.ai|openfontlicense\.org)/.test(u) && !u.startsWith('http://www.w3.org/'));
if (extern.length) { console.error('Unerwartete externe Adressen:\n - ' + extern.join('\n - ')); process.exit(1); }
if (/@import|<link[^>]+href=|<script[^>]+src=/i.test(html)) { console.error('Externe Ressource (@import, <link>, <script src>) gefunden.'); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`Fertig: index.html (${(html.length / 1024).toFixed(0)} KB)`);
