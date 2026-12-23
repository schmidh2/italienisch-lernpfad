/* ==========================================================================
   TEIL 2: TEXTWERKZEUGE (ohne Browser-Zugriff, in Node testbar)
   Tolerante Prüfung: fehlt nur ein Akzent (oder ein Apostroph), heißt es „fast richtig“.
   ========================================================================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const round2 = x => Math.round(x * 100) / 100;
const pct = x => Math.round(x * 100);

function hashStr(s) {
  let x = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { x = Math.imul(x ^ s.charCodeAt(i), 3432918353); x = (x << 13) | (x >>> 19); }
  return x >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, r) {
  r = r || Math.random;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Grundform: Unicode normalisieren, typografische Zeichen vereinheitlichen, Leerzeichen vereinheitlichen,
   Satzzeichen weglassen (? ! . , ; : « » „ “ " … ( )). Der Apostroph bleibt (l'amico). */
function grundform(s, cs) {
  s = String(s).normalize('NFC').replace(/[‘’`´ʼ′]/g, "'").replace(/[«»“”„"]/g, ' ').replace(/[.,;:!?…()  ]/g, ' ').replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
  return cs ? s : s.toLowerCase();
}
/* Akzente entfernen (à è é ì ò ù) */
const ohneAkzent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/æ/g, 'ae').replace(/Æ/g, 'AE');
/* zusätzlich Apostrophe und Leerzeichen weg („l'amico“ = „lamico“ = „l amico“) */
const ohneApostroph = s => ohneAkzent(s).replace(/['\s]/g, '');

/* Vergleicht eine Eingabe mit den gültigen Lösungen.
   Rückgabe: { stufe: 'richtig' | 'fast' | 'falsch', soll: <Schreibweise, die gemeint ist>, was: 'akzent' | 'apostroph' | null } */
/* streng = true: keine Toleranz für Akzente (zum Beispiel bei deutschen Antworten, wo ü, ö, ä zählen) */
/* Gleichbedeutendes: richtig, aber im Moment ist ein anderes Wort gesucht. Je Zeile eine Gruppe, getrennt durch |.
   Zusätzlich gelten alle Karten mit derselben Bedeutung (siehe istSynonym). */
const SYNONYME = [
  "ciao|salve|buongiorno",
  "ciao|arrivederci|a presto|ci vediamo",
  "grazie|grazie mille|molte grazie|tante grazie",
  "mamma|madre",
  "papà|babbo|padre",
  "amico|compagno",
  "amica|compagna",
  "professore|prof|insegnante",
  "professoressa|prof|insegnante",
  "auto|macchina|automobile",
  "bicicletta|bici",
  "appartamento|alloggio",
  "cellulare|telefonino|smartphone",
  "tv|televisione|televisore|tivù",
  "cinema|cine",
  "cominciare|iniziare",
  "finire|terminare",
  "bello|carino",
  "carino|grazioso",
  "simpatico|gentile",
  "felice|contento|allegro",
  "arrabbiato|furioso",
  "va bene|d’accordo|ok|okay",
  "scusa|mi dispiace|chiedo scusa",
  "però|ma",
  "quindi|allora|dunque",
  "anche|pure",
  "velocemente|in fretta|rapidamente",
  "camera|stanza",
  "cameretta|camera da letto",
  "negozio|bottega",
  "vacanze|ferie",
  "armadio|guardaroba",
  "bibita|bevanda",
  "panino|sandwich",
  "abitare|vivere",
  "comprare|acquistare",
  "vorrei|desidero",
  "divertente|spassoso",
  "noioso|palloso",
  "difficile|complicato",
  "facile|semplice",
  "frequentemente|spesso",
  "talvolta|qualche volta|a volte|ogni tanto",
  "di solito|normalmente|generalmente",
  "mai|giammai",
  "molto|tanto",
  "gelateria|yogurteria",
  "treno|convoglio"
];
const SYNONYME_DE = [
  "danke|dankeschön|danke schön|vielen dank|danke sehr",
  "hallo|hi|servus|grüß dich|grüß gott|guten tag",
  "tschüss|tschau|ciao|baba|auf wiedersehen|bis bald|bis später",
  "mutter|mama|mutti",
  "vater|papa|vati",
  "oma|großmutter",
  "opa|großvater",
  "freund|kumpel",
  "schön|hübsch",
  "schnell|rasch|flott",
  "klug|gescheit|intelligent|schlau",
  "toll|super|großartig|prima|klasse|fantastisch|wunderbar|cool|leiwand",
  "glücklich|froh|fröhlich",
  "wütend|zornig|böse|verärgert",
  "anfangen|beginnen|starten",
  "aufhören|beenden",
  "reden|sprechen",
  "schauen|anschauen|sehen",
  "bekommen|erhalten|kriegen",
  "auto|wagen|pkw",
  "fahrrad|rad",
  "handy|mobiltelefon|smartphone",
  "fernseher|fernsehgerät",
  "schwierig|schwer",
  "einfach|leicht",
  "vielleicht|möglicherweise",
  "auch|ebenfalls",
  "aber|jedoch",
  "deshalb|deswegen|daher|darum",
  "geschäft|laden",
  "urlaub|ferien",
  "mistkübel|mülleimer",
  "sessel|stuhl",
  "kasten|schrank",
  "jänner|januar",
  "feber|februar",
  "tomate|paradeiser",
  "kartoffel|erdapfel",
  "krankenhaus|spital",
  "treppe|stiege",
  "in ordnung|okay|ok|alles klar|passt",
  "entschuldigung|verzeihung|es tut mir leid|sorry"
];
const OHNE_ARTIKEL = /^(?:(?:il|lo|la|i|gli|le|un|uno|una|der|die|das|ein|eine|einen|sich)\s+|(?:l|un)['’]\s*)/i;
/* antwort: Sprache der Antwort ('de' oder die Fremdsprache); frage und soll: die zwei Seiten der Karte; paare: [[fremd, deutsch], …] */
function istSynonym(eingabe, soll, frage, antwort, paare) {
  const norm = s => grundform(s).replace(OHNE_ARTIKEL, ''), e = norm(eingabe);
  if (!e) return false;
  const sollFormen = alternativen(soll, antwort).map(norm);
  if (sollFormen.includes(e)) return false;
  const gruppen = antwort === 'de' ? SYNONYME_DE : SYNONYME;
  if (gruppen.some(z => { const g = z.split('|').map(norm); return g.includes(e) && sollFormen.some(x => g.includes(x)); })) return true;
  const fremd = antwort === 'de' ? frage : soll, deutsch = antwort === 'de' ? soll : frage;
  if (antwort === 'de') { const k = norm(fremd); return paare.some(([a, b]) => norm(a) === k && alternativen(b, 'de').map(norm).includes(e)); }
  const bedeutungen = new Set(alternativen(deutsch, 'de').map(norm));
  return paare.some(([a, b]) => alternativen(a, antwort).map(norm).includes(e) && alternativen(b, 'de').some(x => bedeutungen.has(norm(x))));
}

/* Rückmeldung Wort für Wort: welche Wörter weichen ab, welche Satzzeichen sind anders. Satzzeichen zählen nie, sie werden nur gezeigt. */
const SATZZEICHEN = /[“”„«»"‹›.,;:!?…()¡¿]/g;
function vglZerlege(s) {
  const teile = [], woerter = [];
  let offen = [], ws = '';
  for (const m of String(s).trim().match(/\s+|[^\s“”„«»"‹›.,;:!?…()¡¿]+|[“”„«»"‹›.,;:!?…()¡¿]/g) || []) {
    if (/^\s/.test(m)) { ws = m; continue; }
    const x = { t: m, ws, z: m.replace(SATZZEICHEN, '') === '', marke: false };
    ws = '';
    teile.push(x);
    if (!x.z) { x.vor = offen; x.nach = []; offen = []; woerter.push(x); }
    else if (/[¿¡„«‹(]/.test(m) || !woerter.length) offen.push(x);
    else woerter[woerter.length - 1].nach.push(x);
  }
  return { teile, woerter };
}
function vergleichePaar(eingabe, loesung, cs) {
  const a = vglZerlege(eingabe), b = vglZerlege(loesung), A = a.woerter, B = b.woerter;
  const gleich = (i, j) => grundform(A[i].t, cs) === grundform(B[j].t, cs);
  const d = A.map(() => []); 
  const wert = (i, j) => i < 0 ? j + 1 : j < 0 ? i + 1 : d[i][j];
  for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) d[i][j] = Math.min(wert(i - 1, j - 1) + (gleich(i, j) ? 0 : 1), wert(i - 1, j) + 1, wert(i, j - 1) + 1);
  let i = A.length - 1, j = B.length - 1, satz = false;
  const zeichen = w => [w.vor, w.nach].map(l => l.map(x => x.t).join('')).join('|');
  while (i >= 0 || j >= 0) {
    if (i >= 0 && j >= 0 && wert(i, j) === wert(i - 1, j - 1) + (gleich(i, j) ? 0 : 1)) {
      if (!gleich(i, j)) A[i].marke = B[j].marke = true;
      if (zeichen(A[i]) !== zeichen(B[j])) { satz = true; [...A[i].vor, ...A[i].nach, ...B[j].vor, ...B[j].nach].forEach(x => { x.marke = true; }); }
      i--; j--;
    } else if (i >= 0 && wert(i, j) === wert(i - 1, j) + 1) A[i--].marke = true;
    else B[j--].marke = true;
  }
  return { e: a.teile, l: b.teile, abstand: wert(A.length - 1, B.length - 1), woerter: B.length, satz };
}
/* Aus mehreren gültigen Lösungen die nächstliegende nehmen (bei Gleichstand die erste) */
function vergleiche(eingabe, loesungen, cs) {
  return [].concat(loesungen).map(l => vergleichePaar(eingabe, l, cs)).reduce((best, v) => v.abstand < best.abstand ? v : best);
}
function pruefeAntwort(eingabe, loesungen, cs, streng) {
  const liste = [].concat(loesungen);
  const e = grundform(eingabe, cs);
  if (!e) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (grundform(l, cs) === e) return { stufe: 'richtig', soll: l, was: null };
  const ohneZ = x => grundform(String(x).replace(SATZZEICHEN, ''), cs), ez = ohneZ(eingabe);
  for (const l of liste) if (ez && ohneZ(l) === ez) return { stufe: 'richtig', soll: l, was: null };
  if (streng) return { stufe: 'falsch', soll: liste[0], was: null };
  for (const l of liste) if (ohneAkzent(grundform(l, cs)) === ohneAkzent(e)) return { stufe: 'fast', soll: l, was: 'akzent' };
  for (const l of liste) if (ohneApostroph(grundform(l, cs)) === ohneApostroph(e)) return { stufe: 'fast', soll: l, was: 'apostroph' };
  return { stufe: 'falsch', soll: liste[0], was: null };
}
const FAST_PUNKTE = 0.5;
function fastHinweis(r) {
  if (r.stufe !== 'fast') return '';
  return r.was === 'apostroph'
    ? `Es fehlt ein Apostroph oder ein Leerzeichen (oder ein Akzent): ${r.soll}. `
    : `Dir fehlt nur ein Akzent (oder er zeigt in die falsche Richtung): ${r.soll}. `;
}

/* Alternativen für Vokabeln: „la casa / das Haus“: Eingaben mit und ohne Artikel gelten; mehrere Bedeutungen mit / ; , getrennt. */
const ARTIKEL_IT = /^(?:(?:il|lo|la|i|gli|le|un|uno|una)\s+|(?:l|un)['’]\s*)/i;
const ARTIKEL_DE = /^(der|die|das|ein|eine|einen|einem|einer)\s+/i;
/* „er/sie sprach“ → „er sprach“, „sie sprach“; „Lehrer/in“ → „Lehrer“, „Lehrerin“ (nicht „in“ allein) */
function schraegstrich(s) {
  let out = [''];
  for (const wort of s.split(' ')) {
    const [a, b, ...mehr] = wort.split('/');
    const formen = !a || !b || mehr.length || b[0] === '-' ? [wort, a || wort] : /^(in|innen|r|s|n|e)[.,!?]?$/.test(b) && a.length > 3 ? [a, a + b, wort] : [a, b, wort];
    out = out.flatMap(x => formen.map(w => (x ? x + ' ' : '') + w));
  }
  return out;
}
/* Karten wie „red · blue · green = rot · blau · grün“ einzeln abfragen */
function kartenEinzeln(karten) {
  return (karten || []).flatMap(([a, b]) => {
    const x = a.split(' · '), y = b.split(' · ');
    return x.length > 1 && x.length === y.length ? x.map((w, i) => [w, y[i]]) : [[a, b]];
  });
}
function alternativen(text, sprache) {
  const roh = String(text), satz = /[.!?]\s*$/.test(roh);              /* ganze Sätze nicht am Beistrich zerlegen */
  const trenner = satz ? /\s+\/\s*|\s*\/\s+|\s*[;|]\s*/ : /\s+\/\s*|\s*\/\s+|\s*[;|]\s*|\s*,\s*(?![^()]*\))/;
  const ohne = x => x.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const teile = roh.split(trenner).flatMap(x => [ohne(x), ohne(x.replace(/(\p{L})\((\p{L}{1,3})\)/gu, '$1$2'))]).flatMap(schraegstrich).filter(Boolean);
  const re = sprache === 'it' ? ARTIKEL_IT : ARTIKEL_DE;
  const out = new Set();
  for (const t of teile) { out.add(t); const o = t.replace(re, ''); if (o && o !== t && o.length > 1) out.add(o); }
  /* auch der ganze Text selbst (falls die Bedeutung ein Komma enthält) */
  out.add(ohne(roh)); out.add(roh);
  return [...out];
}

/* ==========================================================================
   HÖRTEMPO (rein rechnerisch, ohne Browser testbar)
   Vier Stufen: Normal und drei Schritte langsamer. Je langsamer, desto kürzer sind die Stücke und desto länger die
   Pausen dazwischen. Das klingt natürlicher, als nur das Sprechtempo zu senken (sehr langsame Stimmen klingen sonst gedehnt).
   ========================================================================== */
const TEMPO = [
  { name: 'Normal', kurz: 'Normal', rate: 0.92, pause: 0, teile: 0 },
  { name: 'Langsamer', kurz: 'Langsamer', rate: 0.78, pause: 250, teile: 1 },
  { name: 'Langsam', kurz: 'Langsam', rate: 0.64, pause: 400, teile: 2 },
  { name: 'Sehr langsam', kurz: 'Sehr langsam', rate: 0.52, pause: 600, teile: 2 }
];
/* Erkennt grob, ob ein kurzer Text italienisch ist (für das lang-Attribut, damit Bildschirmleser die richtige Stimme nehmen) */
function sieheItalienisch(t) {
  t = String(t);
  if (/[äöüß]/i.test(t)) return false;
  if (/\b(der|die|das|und|ist|nicht|ein|eine|ich|wir|mit|von|den|dem|zu)\b/i.test(t)) return false;
  if (/[àèìòù]|é(?=[\s.,!?]|$)/i.test(t)) return true;
  if (/(^|\s)(l|un|dell|all|nell|c|dov|com|quant)['’]\p{L}/iu.test(t)) return true;
  if (/(^|\s)(ciao|buongiorno|buonasera|grazie|prego|scusa|arrivederci|sì)(?=[\s.,!?;:’']|$)/iu.test(t)) return true;
  return /(^|\s)(il|lo|la|gli|le|un|uno|una|io|tu|lui|lei|noi|voi|loro|sono|sei|siamo|ho|hai|abbiamo|che|chi|dove|come|quando|mi|ti|di|del|della|al|alla|nel|nella|con|per|non|molto|questo|questa)(\s|$)/i.test(t);
}
/* Text für die Stimme vorbereiten: Schrägstriche, Pfeile, Pluszeichen und Klammern, die sonst falsch vorgelesen würden */
/* Vorgelesener Text: Trennpunkte und Gedankenstriche werden zu Pausen (sonst sprechen manche Stimmen sie mit), ein einzelner
   Großbuchstabe wird klein übergeben (sonst „capital A“ bzw. „A majuscule“). EINZELTON: einzelne Wörter, die die Stimme
   sonst als Buchstabennamen liest („e accento grave“, „i griega“). */
const EINZELTON = { 'à': 'a', 'è': 'eh', 'é': 'e', 'ì': 'i', 'ò': 'o', 'ù': 'u' };
function ttsText(t) {
  const s = ttsBereinigt(String(t)
    .replace(/^\s*[·–—]\s+/, '')
    .replace(/([.!?…;:,])\s*[·–—]\s+/g, '$1 ')
    .replace(/\s*·\s*|\s+[–—]\s+/g, ', ')).trim();
  if (/^\p{Lu}[.!?]?$/u.test(s)) return s.toLowerCase();
  return EINZELTON[s] || s;
}
function ttsBereinigt(t) {
  return String(t)
    .replace(/\((?:o|a|i|e|m|w|f|Mz\.)\)/g, '')
    .replace(/\s*[→=]\s*/g, ', ')
    .replace(/(\D)\s*\/\s*-?(?=\D)/g, '$1, ')
    .replace(/(^|[\s(,])-(?=\p{L})/gu, '$1')
    .replace(/[«»„“”"()*]/g, '')
    .replace(/\+/g, ' ')
    .replace(/…/g, '...').replace(/\s{2,}/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();
}
/* Text in Stücke teilen: Stufe 0 gar nicht, Stufe 1 nach Satzzeichen (. ! ? ...), ab Stufe 2 auch nach Komma, Semikolon, Doppelpunkt */
function zerlege(text, teile) {
  const t = ttsText(text);
  if (!teile) return [t];
  const re = teile >= 2 ? /[^.!?;:,]+(?:\.\.\.|[.!?;:,])*/g : /[^.!?]+(?:\.\.\.|[.!?])*/g;
  const r = (t.match(re) || [t]).map(x => x.trim()).filter(x => /[a-zàèéìòù0-9]/i.test(x));
  return r.length ? r : [t];
}
/* Stücke für eine Folge von Zeilen [{wer, text}] bei einer Tempostufe. minTeile 1: auch beim normalen Tempo satzweise (für Pause und Weiter) */
function hoerStuecke(zeilen, stufe, minTeile) {
  const T = TEMPO[Math.max(0, Math.min(3, stufe | 0))];
  const out = [];
  zeilen.forEach((z, zi) => {
    const teile = zerlege(z.text, Math.max(T.teile, minTeile || 0));
    teile.forEach((tx, i) => out.push({ text: tx, wer: z.wer || 'A', pause: i === teile.length - 1 ? (zi === zeilen.length - 1 ? 0 : 350 + T.pause) : T.pause }));
  });
  return out;
}
