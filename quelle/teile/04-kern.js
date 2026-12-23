/* ==========================================================================
   TEIL 4: KERN (Browser): Bauhilfen, Fortschritt, Vorlesen, Sonderzeichenleiste
   ========================================================================== */
const app = document.getElementById('app');

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}

/* Markierte Gegenüberstellung nach einer getippten Antwort; null, wenn es nichts zu zeigen gibt */
function vergleichNode(eingabe, loesungen, cs, stufe, lang) {
  if (!String(eingabe).trim()) return null;
  const v = vergleiche(eingabe, loesungen, cs);
  const worte = stufe !== 'richtig' && v.abstand > 0 && v.woerter > 1;
  const satz = v.satz && (stufe !== 'richtig' || v.abstand === 0);
  if (!worte && !satz) return null;
  const zeile = (titel, teile, art) => h('p', null, h('span', { class: 'vgl-titel' }, titel + ' '), h('span', { lang },
    teile.flatMap(x => [x.ws, x.marke && (x.z ? satz : worte) ? h('mark', { class: x.z ? 'vgl-satz' : art }, x.t) : x.t])));
  return h('div', { class: 'vgl' },
    worte || stufe !== 'richtig' ? zeile('Deine Antwort:', v.e, 'vgl-falsch') : null,
    zeile('Richtig:', v.l, 'vgl-richtig'),
    satz ? h('p', { class: 'small' }, 'Gelb markiert sind Satzzeichen. Sie zählen nicht, es geht um die Wörter.') : null);
}

/* Fortschritt (nur lokal im Browser) ---------------------------------------- */
const KEY = 'ita.v1';
let prog = { themen: {}, vokabeln: [], konj: {}, eltern: {}, einst: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.themen) prog = Object.assign(prog, s); } catch (e) {}
prog.vokabeln = Array.isArray(prog.vokabeln) ? prog.vokabeln : [];
prog.konj = prog.konj || {}; prog.eltern = prog.eltern || {}; prog.einst = prog.einst || {}; prog.zusatz = prog.zusatz || {};
let speichernOk = true;
function saveProg() { try { localStorage.setItem(KEY, JSON.stringify(prog)); speichernOk = true; } catch (e) { speichernOk = false; } }
const done = id => ((prog.themen[id] || {}).best || 0) >= 0.7;
const STERN_AB = 0.9, GOLD_AB = 1;
function sterne(id) { const b = (prog.themen[id] || {}).best || 0; return b >= GOLD_AB ? 2 : b >= STERN_AB ? 1 : 0; }
const stern = id => sterne(id) >= 1;
const heute = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); };

const lvl = (() => { const c = {}; const f = t => c[t.id] || (c[t.id] = 1 + Math.max(0, ...t.voraus.map(v => f(BY[v])))); return f; })();
const FOLGE = {};
THEMEN.forEach(t => t.voraus.forEach(v => (FOLGE[v] = FOLGE[v] || []).push(t.id)));
function status(t) {
  if (!verfuegbar(t)) return 'bald';
  if (done(t.id)) return 'fertig';
  const offen = t.voraus.map(v => BY[v]).filter(v => verfuegbar(v) && !done(v.id));
  return offen.length ? 'spaeter' : 'bereit';
}
function empfohlen() {
  return THEMEN.filter(t => status(t) === 'bereit' || status(t) === 'spaeter').filter(verfuegbar).sort((a, b) => a.nr - b.nr)[0];
}
function chip(id) {
  const t = BY[id], st = status(t);
  return h('a', { class: 'chip ' + st, href: '#/thema/' + id }, (st === 'fertig' ? '✓ ' : '') + t.titel + (st === 'bald' ? ' (bald)' : ''));
}
function copyText(text, btn) {
  const ok = () => { const o = btn.textContent; btn.textContent = 'Kopiert ✓'; setTimeout(() => btn.textContent = o, 1800); };
  const ersatz = () => {
    const ta = h('textarea', { style: 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0', readonly: true }, text);
    document.body.append(ta); ta.focus(); ta.select();
    let gut = false; try { gut = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    if (gut) ok(); else window.prompt('Zum Kopieren Strg+C drücken (am Mac Cmd+C), dann Enter:', text);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, ersatz);
  else ersatz();
}

/* ==========================================================================
   VORLESEN (speechSynthesis, läuft am Gerät, keine Aufnahme)
   Es werden nur lokal installierte italienische Stimmen benutzt (localService); Stimmen, die über das Internet
   arbeiten (zum Beispiel in manchen Browsern), werden bewusst nicht verwendet.
   ========================================================================== */
const TTS = { stimmen: [], fremde: 0, bereit: false, gefragt: false };
const hatSynth = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
const spLang = v => String(v.lang || '').replace('_', '-').toLowerCase();
function ttsLaden() {
  if (!hatSynth) return;
  const alle = speechSynthesis.getVoices() || [];
  const it = alle.filter(v => spLang(v).startsWith('it'));
  const lokal = it.filter(v => v.localService);
  /* it-IT zuerst (Italien), dann andere italienische Stimmen (it-CH) */
  /* Normale Systemstimmen (Name ohne Klammer, z. B. „Alice“, „Federica“) vor Spaß- und Spezialstimmen („Eddy (Italienisch (Italien))“) */
  const normal = v => !/[(]/.test(v.name) && !/\b(jacques|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b|novelty|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox/i.test(v.name);
  lokal.sort((a, b) => (spLang(b) === 'it-it') - (spLang(a) === 'it-it') || normal(b) - normal(a) || a.name.localeCompare(b.name));
  TTS.stimmen = lokal; TTS.fremde = it.length - lokal.length;
  TTS.bereit = lokal.length > 0;
}
if (hatSynth) { ttsLaden(); try { speechSynthesis.addEventListener('voiceschanged', ttsLaden); } catch (e) { speechSynthesis.onvoiceschanged = ttsLaden; } }
/* Wartet kurz, bis die Stimmenliste geladen ist (manche Browser füllen sie verzögert) */
function ttsWarten(ms = 1500) {
  return new Promise(res => {
    if (!hatSynth) return res(false);
    ttsLaden(); if (TTS.bereit) return res(true);
    const t0 = Date.now();
    const iv = setInterval(() => { ttsLaden(); if (TTS.bereit || Date.now() - t0 > ms) { clearInterval(iv); res(TTS.bereit); } }, 150);
  });
}
function gewaehlteStimme() {
  const uri = prog.einst.stimme;
  return TTS.stimmen.find(v => v.voiceURI === uri) || TTS.stimmen[0] || null;
}
/* Zweite Stimme für Gespräche (Sprecher B): eine andere lokale italienische Stimme, sonst dieselbe Stimme mit anderer Tonhöhe */
function stimmeFuer(wer) {
  const v = gewaehlteStimme();
  if (wer !== 'B' || !v) return { stimme: v, pitch: 1 };
  const w = prog.einst.stimme2 && TTS.stimmen.find(x => x.voiceURI === prog.einst.stimme2);
  if (w) return { stimme: w, pitch: 1 };
  const anders = TTS.stimmen.find(x => x !== v && spLang(x) === spLang(v) && !/[(]/.test(x.name));
  return anders ? { stimme: anders, pitch: 1 } : { stimme: v, pitch: 1.18 };
}
let TTS_ID = 0;
function stopSprich() { TTS_ID++; try { if (hatSynth) speechSynthesis.cancel(); } catch (e) {} document.querySelectorAll('.tempo-knoepfe .spielt').forEach(b => b.classList.remove('spielt')); }
/* Spielt eine Folge von Stücken [{text, wer, pause}] hintereinander, mit Pausen dazwischen. Gibt false zurück, wenn es nicht geht.
   ab: erstes Stück (für „Weiter“ nach einer Pause); onPos(i) meldet das Stück, bei dem es gerade ist. */
function spielStuecke(stuecke, stufe, onEnde, ab, onPos) {
  if (!hatSynth || !stuecke.length) return false;
  ttsLaden();
  if (!gewaehlteStimme()) { ttsHinweis(); return false; }
  const T = TEMPO[Math.max(0, Math.min(3, stufe | 0))];
  try { speechSynthesis.cancel(); } catch (e) {}
  const id = ++TTS_ID;
  let i = ab || 0;
  const weiter = () => {
    if (id !== TTS_ID) return;
    if (i >= stuecke.length) { if (onEnde) onEnde(); return; }
    const nr = i, s = stuecke[i++];
    if (onPos) onPos(nr);
    const sp = stimmeFuer(s.wer);
    const u = new SpeechSynthesisUtterance(s.text);
    u.voice = sp.stimme; u.lang = (sp.stimme && sp.stimme.lang) || 'it-IT'; u.rate = T.rate; u.pitch = sp.pitch;
    let fertig = false, sicher = 0;
    const ende = () => { if (fertig) return; fertig = true; clearTimeout(sicher); if (id !== TTS_ID) return; if (onPos) onPos(nr + 1); setTimeout(weiter, s.pause || 0); };
    u.onend = ende; u.onerror = ende;
    sicher = setTimeout(ende, 3000 + s.text.length * 150 / T.rate);
    try { TTS.aktuell = u; speechSynthesis.speak(u); if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { ende(); }
  };
  weiter();
  return true;
}
/* Einfaches Vorlesen eines Textes. stufe: true / false (früher „langsam“) oder 0 bis 3 */
function sprich(text, stufe) {
  if (!hatSynth || text === undefined || text === null || String(text).trim() === '') return false;
  const st = stufe === true ? 2 : typeof stufe === 'number' ? stufe : (prog.einst.langsam ? 2 : 0);
  return spielStuecke(hoerStuecke([{ wer: 'A', text: String(text) }], st), st);
}
function ttsHinweis() {
  const t = document.getElementById('tts-hinweis');
  if (t) return;
  const box = h('div', { id: 'tts-hinweis', class: 'toast', role: 'alert' },
    h('strong', null, 'Keine italienische Stimme auf diesem Gerät. '),
    'Zum Vorlesen braucht dein Gerät eine installierte italienische Stimme (am iPad: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Italienisch; am Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte). ',
    h('button', { type: 'button', class: 'btn sec', onclick: () => box.remove() }, 'OK'));
  document.body.append(box);
}
/* Knopf zum Vorlesen (normal und langsam). Mit sichtbarem Text gilt der sichtbare Text als Name (WCAG 2.5.3);
   bei den kleinen Knöpfen ohne Text sagt `name` (z. B. „Beispielsatz“), was vorgelesen wird. */
function sprechKnoepfe(text, klein, name) {
  if (!hatSynth) return h('span', { class: 'small' }, 'Vorlesen geht in diesem Browser nicht.');
  const em = e => h('span', { 'aria-hidden': 'true' }, e + ' ');
  return h('span', { class: 'sprech' + (klein ? ' klein' : '') },
    h('button', { type: 'button', class: 'btn sec spb', 'aria-label': klein ? (name ? name + ' vorlesen' : 'Vorlesen') : null, onclick: () => sprich(text, false) }, em('🔊'), klein ? '' : 'Anhören'),
    h('button', { type: 'button', class: 'btn sec spb', 'aria-label': klein ? (name ? name + ' langsam vorlesen' : 'Langsam vorlesen') : null, onclick: () => sprich(text, 2) }, em('🐢'), klein ? '' : 'Langsam'));
}
/* Hör-Player für Aufgaben: vier Knöpfe (Normal und drei Schritte langsamer), Pause / Weiter, Stopp, beliebig oft.
   Pause und Weiter arbeiten satzweise (speechSynthesis.pause ist auf iPad und Android unzuverlässig).
   zeilen: [{wer, text}] (ein Gespräch) oder ein einfacher Text. */
function tempoKnoepfe(zeilen) {
  if (!hatSynth) return h('span', { class: 'small' }, 'Vorlesen geht in diesem Browser nicht.');
  const z = typeof zeilen === 'string' ? [{ wer: 'A', text: zeilen }] : zeilen;
  const box = h('div', { class: 'tempo-knoepfe', role: 'group', 'aria-label': 'Abspielen mit Tempo' });
  const marken = ['▶', '🐢', '🐢🐢', '🐢🐢🐢'];
  const status = h('span', { class: 'small tempo-status', 'aria-live': 'polite' });
  let lauf = null; /* { stufe, stuecke, pos, knopf, pausiert } */
  const zuruecksetzen = () => { box.querySelectorAll('.spielt').forEach(x => x.classList.remove('spielt')); stopp.hidden = true; pause.hidden = true; status.textContent = ''; lauf = null; };
  const spiele = () => {
    const l = lauf;
    const ok = spielStuecke(l.stuecke, l.stufe, () => zuruecksetzen(), l.pos, n => { l.pos = n; });
    if (!ok) { zuruecksetzen(); return; }
    l.pausiert = false;
    box.querySelectorAll('.spielt').forEach(x => x.classList.remove('spielt'));
    l.knopf.classList.add('spielt'); stopp.hidden = false; pause.hidden = false; pause.textContent = '❚❚ Pause'; status.textContent = 'Tempo: ' + TEMPO[l.stufe].name;
  };
  const stopp = h('button', { type: 'button', class: 'btn sec spb stopp', hidden: true, onclick: () => { stopSprich(); zuruecksetzen(); } }, '■ Stopp');
  const pause = h('button', { type: 'button', class: 'btn sec spb pause', hidden: true, onclick: () => {
    if (!lauf) return;
    if (lauf.pausiert) return spiele();
    stopSprich(); lauf.pausiert = true; pause.textContent = '▶ Weiter'; status.textContent = 'Pausiert';
  } }, '❚❚ Pause');
  TEMPO.forEach((T, i) => {
    const b = h('button', { type: 'button', class: 'btn sec spb tempo', 'aria-label': T.name + ' abspielen', onclick: () => {
      lauf = { stufe: i, stuecke: hoerStuecke(z, i, 1), pos: 0, knopf: b, pausiert: false };
      spiele();
    } }, marken[i] + ' ', h('span', { class: 'tn' }, T.kurz));
    box.append(b);
  });
  box.append(pause, stopp, status);
  return box;
}
/* Lautsprecher-Knöpfe im Text (data-sp) */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('button.spk');
  /* nur Knöpfe mit data-sp: Knöpfe mit eigenem onclick (Tabellen, Trainer) sprechen schon selbst, sonst käme „undefined“ */
  if (b && b.dataset.sp !== undefined) sprich(b.dataset.sp, !!b.dataset.slow);
});

/* ==========================================================================
   AKZENTLEISTE: à è é ì ò ù (mit Umschalter für Großbuchstaben)
   Die Leiste nimmt dem Eingabefeld nicht den Fokus (wichtig am iPad, sonst klappt die Tastatur zu).
   ========================================================================== */
const SONDER = ['à', 'è', 'é', 'ì', 'ò', 'ù'];
function sonderleiste(inp) {
  let gross = false;
  const knoepfe = SONDER.map(c => {
    const b = h('button', { type: 'button', class: 'sz', 'aria-label': 'Zeichen ' + c }, c);
    const einfuegen = () => {
      if (inp.disabled) return;
      const z = gross ? c.toUpperCase() : c;
      const a = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? a;
      inp.value = inp.value.slice(0, a) + z + inp.value.slice(e);
      try { inp.setSelectionRange(a + z.length, a + z.length); } catch (x) {}
      inp.focus();
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    };
    b.addEventListener('pointerdown', e => e.preventDefault());       /* Fokus bleibt im Eingabefeld */
    b.addEventListener('mousedown', e => e.preventDefault());
    b.addEventListener('click', einfuegen);
    b.update = () => { b.textContent = gross ? c.toUpperCase() : c; };
    return b;
  });
  const shift = h('button', { type: 'button', class: 'sz sh', 'aria-pressed': 'false', 'aria-label': 'Großbuchstaben', onclick: () => {
    gross = !gross; shift.setAttribute('aria-pressed', String(gross)); knoepfe.forEach(b => b.update());
    inp.focus();
  } }, '⇧');
  shift.addEventListener('pointerdown', e => e.preventDefault());
  shift.addEventListener('mousedown', e => e.preventDefault());
  const leiste = h('div', { class: 'sonder', role: 'group', 'aria-label': 'Sonderzeichen' }, knoepfe, shift);
  leiste.sperren = () => { knoepfe.forEach(b => { b.disabled = true; }); shift.disabled = true; };
  return leiste;
}
/* Eingabefeld für Italienisch (kein Autokorrektur-Eingriff) mit Leiste darunter */
function itFeld(opt) {
  opt = opt || {};
  const inp = h('input', { type: 'text', class: opt.klasse || 'gap', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
    lang: opt.lang || 'it', 'aria-label': opt.label || 'Antwort', size: opt.size || 12, enterkeyhint: 'done' });
  return { inp, leiste: sonderleiste(inp) };
}

/* Zwei Karten sind zu ähnlich, wenn Wort oder eine deutsche Bedeutung übereinstimmen. */
const teile = de => de.replace(/\([^)]*\)/g, ' ').split(/[,;]|\s\/\s/).map(x => grundform(x)).filter(Boolean);
const verwechselbar = (a, b) => grundform(a.it) === grundform(b.it) || teile(a.de).some(x => teile(b.de).includes(x));

/* Übersetzungsrichtung für alle Übungen. Gespeichert ist die Sprache der Frage: 'it' (Italienisch → Deutsch), 'de' (Deutsch → Italienisch) oder 'gemischt'. */
const richtungWahl = () => prog.einst.vokRichtung || 'gemischt';
const frageFremd = () => { const w = richtungWahl(); return w === 'gemischt' ? Math.random() < 0.5 : w === 'it'; };
const RICHTUNGEN = [['gemischt', 'gemischt'], ['it', 'nur Italienisch → Deutsch'], ['de', 'nur Deutsch → Italienisch']];
function richtungFeld(nachher) {
  return h('div', { class: 'optionen' }, h('label', null, 'Übersetzen: ', h('select', { onchange: e => { prog.einst.vokRichtung = e.target.value; saveProg(); if (nachher) nachher(); } },
    RICHTUNGEN.map(([v, n]) => h('option', { value: v, selected: richtungWahl() === v }, n)))));
}

/* Übersetzungsaufgaben aus den Wörtern des Kapitels. Die falschen Antworten sind möglichst von derselben Art (Wort oder Satz). */
function uebersetzAufgaben(t, anzahl) {
  const karten = shuffle((t.karten || []).map(k => ({ it: k[0], de: k[1] })));
  const satz = k => /[.!?…]$/.test(k.it), woerter = k => k.it.split(' ').length;
  const out = [];
  for (const k of karten) {
    if (out.length >= anzahl) break;
    const nah = shuffle(karten).sort((a, b) => (satz(a) !== satz(k)) - (satz(b) !== satz(k)) || Math.min(3, Math.abs(woerter(a) - woerter(k))) - Math.min(3, Math.abs(woerter(b) - woerter(k))));
    const gewaehlt = [k];
    for (const x of nah) { if (gewaehlt.length >= 4) break; if (!gewaehlt.some(y => verwechselbar(x, y))) gewaehlt.push(x); }
    if (gewaehlt.length < 4) continue;
    const fremd = frageFremd();
    const ex = A(fremd ? 'Was heißt das auf Deutsch?' : 'Wie sagt man das auf Italienisch?', gewaehlt.map(x => fremd ? x.de : x.it), 0, k.it + ' = ' + k.de);
    out.push(Object.assign(ex, { zeige: fremd ? k.it : k.de, zeigeLang: fremd ? 'it' : 'de', optLang: fremd ? 'de' : 'it' }));
  }
  return out;
}

function view(fn) {
  if (cleanup) { cleanup(); cleanup = null; }
  if (hatSynth) { try { speechSynthesis.cancel(); } catch (e) {} }
  app.replaceChildren();
  window.scrollTo(0, 0);
  fn();
}
let cleanup = null;
