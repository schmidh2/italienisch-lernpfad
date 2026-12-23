/* ==========================================================================
   TEIL 8: VOKABELTRAINER mit Wiederholung in Abständen (Leitner-Fächer)
   Eigene Wörter kann man selbst eintippen. Gespeichert wird nur im localStorage (prog.vokabeln).
   Karte: { id, es, de, lekt, box (0–5), faellig (Tag, siehe heute()), ok, fa }
   ========================================================================== */
const INTERVALL = [0, 1, 3, 7, 14, 30];                 /* Tage bis zur nächsten Wiederholung je Fach */
const FACH_NAMEN = ['neu', '1 Tag', '3 Tage', '1 Woche', '2 Wochen', '1 Monat'];
const vokSchluessel = v => grundform(v.it) + '|' + grundform(v.de);
function vokId() { return 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function vokHinzu(es, de, lekt) {
  es = String(es).trim(); de = String(de).trim(); lekt = String(lekt || '').trim().slice(0, 24);
  if (!es || !de) return 'leer';
  const neu = { id: vokId(), it: es.slice(0, 80), de: de.slice(0, 120), lekt, box: 0, faellig: heute(), ok: 0, fa: 0 };
  if (prog.vokabeln.some(v => vokSchluessel(v) === vokSchluessel(neu))) return 'doppelt';
  prog.vokabeln.push(neu); saveProg();
  return 'ok';
}
/* Mehrere Zeilen „italienisch = deutsch“ (auch mit Tab, Semikolon oder Gedankenstrich); optional „ | Thema“ am Ende */
function vokMehrere(text) {
  let neu = 0, doppelt = 0, fehler = 0;
  for (const zeile of String(text).split(/\r?\n/)) {
    if (!zeile.trim()) continue;
    const [kern, lekt] = zeile.split(/\s*\|\s*/);
    const m = /^(.+?)\s*(?:=|\t|;|\s[–—-]\s)\s*(.+)$/.exec(kern.trim());
    if (!m) { fehler++; continue; }
    const r = vokHinzu(m[1], m[2], lekt);
    if (r === 'ok') neu++; else if (r === 'doppelt') doppelt++; else fehler++;
  }
  return { neu, doppelt, fehler };
}
const vokExport = () => 'ITPV1:' + JSON.stringify(prog.vokabeln.map(v => ({ it: v.it, de: v.de, l: v.lekt, b: v.box, f: v.faellig - heute(), o: v.ok, x: v.fa })));
function vokImport(text) {
  text = String(text).trim();
  if (!text.startsWith('ITPV1:')) return vokMehrere(text);
  let arr; try { arr = JSON.parse(text.slice(6)); } catch (e) { return { neu: 0, doppelt: 0, fehler: 1 }; }
  if (!Array.isArray(arr)) return { neu: 0, doppelt: 0, fehler: 1 };
  let neu = 0, doppelt = 0, fehler = 0;
  for (const o of arr) {
    if (!o || typeof o.it !== 'string' || typeof o.de !== 'string') { fehler++; continue; }
    const r = vokHinzu(o.it, o.de, o.l);
    if (r === 'ok') {
      const v = prog.vokabeln[prog.vokabeln.length - 1];
      v.box = Math.min(5, Math.max(0, +o.b || 0)); v.faellig = heute() + Math.round(+o.f || 0); v.ok = +o.o || 0; v.fa = +o.x || 0;
      neu++;
    } else if (r === 'doppelt') doppelt++; else fehler++;
  }
  saveProg();
  return { neu, doppelt, fehler };
}
const meldeImport = r => `${r.neu} neu${r.doppelt ? `, ${r.doppelt} schon vorhanden` : ''}${r.fehler ? `, ${r.fehler} Zeile(n) nicht verstanden (Form: italienisch = deutsch)` : ''}.`;

/* Kapitelwortschatz: die Abfragekarten der Kapitel stehen fertig bereit. In die Karteikästen kommt eine Karte erst, wenn sie beantwortet wurde. */
const lektName = th => th.label;
const lektTitel = th => `${th.label}: ${th.titel}`;
function lektionsKarten(th) {
  const da = new Map(prog.vokabeln.map(v => [vokSchluessel(v), v])), gesehen = new Set(), out = [];
  for (const [it, de] of kartenEinzeln(th.karten)) {
    const s = vokSchluessel({ it, de });
    if (gesehen.has(s)) continue;
    gesehen.add(s);
    out.push(da.get(s) || { id: vokId(), it, de, lekt: lektName(th), box: 0, faellig: heute(), ok: 0, fa: 0 });
  }
  return out;
}

/* Karten tragen die Kapitelnummer als Text. Nach einer Umstellung der Kapitel bekommen alte Kapitelkarten die aktuelle Nummer; selbst benannte Themen bleiben. */
function vokThemenAuffrischen() {
  const wo = new Map(); let neu = false;
  for (const th of THEMEN) for (const [it, de] of kartenEinzeln(th.karten)) { const s = vokSchluessel({ it, de }); wo.set(s, (wo.get(s) || []).concat(lektName(th))); }
  for (const v of prog.vokabeln) {
    if (!/^(Einstieg|Start|Kapitel \d+|Kultur \d)$/.test(v.lekt || '')) continue;
    const namen = wo.get(vokSchluessel(v)) || [''];
    if (!namen.includes(v.lekt)) { v.lekt = namen[0]; neu = true; }
  }
  if (neu) saveProg();
}

function vokabelnPage() {
  vokThemenAuffrischen();
  document.title = 'Vokabeltrainer – Italienisch-Lernpfad';
  const wrap = h('div', { class: 'voks' });
  const status = h('div'), liste = h('div'), msg = h('p', { class: 'hint', 'aria-live': 'polite' });
  const lektionen = h('div'), offen = new Set([prog.einst.vokGruppe]);
  function zeichneLektionen() {
    const gruppen = Object.keys(LERNJAHRE).map(j => [j, THEMEN.filter(th => String(th.jahr) === j && verfuegbar(th) && th.karten && th.karten.length)]).filter(g => g[1].length);
    lektionen.replaceChildren(h('section', { class: 'card' }, h('h2', null, 'Wortschatz aus den Kapiteln'),
      h('p', { class: 'small' }, 'Die wichtigsten Wörter und Sätze jedes Kapitels sind schon da. Öffne dein Lernjahr und tippe auf „Üben“. Was du beantwortet hast, wandert in deine Karteikästen und kommt zur Wiederholung wieder.'),
      gruppen.map(([j, themen]) => h('details', { class: 'vok-lekt', open: offen.has(j), ontoggle: e => { if (e.target.open) { offen.add(j); prog.einst.vokGruppe = j; saveProg(); } else offen.delete(j); } },
        h('summary', null, LERNJAHRE[j].titel),
        h('ul', null, themen.map(th => {
          const karten = lektionsKarten(th), geuebt = karten.filter(v => prog.vokabeln.includes(v)).length;
          return h('li', null,
            h('div', null, h('a', { href: '#/thema/' + th.id }, lektTitel(th)), h('span', { class: 'small' }, karten.length + ' Karten' + (geuebt ? ', ' + geuebt + ' schon geübt' : ''))),
            h('a', { class: 'btn klein', href: '#/vokabeln/ueben?k=' + th.id, 'aria-label': 'Üben: ' + th.titel }, 'Üben'));
        }))))));
  }
  function zeichneStatus() {
    zeichneLektionen();
    const t = heute(), faellig = prog.vokabeln.filter(v => v.faellig <= t).length;
    const faecher = FACH_NAMEN.map((n, i) => prog.vokabeln.filter(v => v.box === i).length);
    const max = Math.max(1, ...faecher);
    status.replaceChildren(h('div', { class: 'card' },
      h('h2', null, 'Dein Stand'),
      h('p', null, prog.vokabeln.length ? h('span', null, h('strong', null, String(prog.vokabeln.length)), ' Karten, ', h('strong', null, String(faellig)), ' davon heute fällig.') : 'Du hast noch nichts geübt. Wähle unten ein Kapitel und tippe auf „Üben“.'),
      prog.vokabeln.length ? h('div', { class: 'faecher', role: 'img', 'aria-label': 'Karten pro Fach: ' + faecher.map((n, i) => FACH_NAMEN[i] + ' ' + n).join(', ') }, faecher.map((n, i) =>
        h('div', { class: 'fach' }, h('span', { class: 'fach-n' }, String(n)), h('span', { class: 'fach-bar', style: `height:${Math.round(10 + 50 * n / max)}px` }), h('span', { class: 'fach-t' }, FACH_NAMEN[i])))) : null,
      h('div', { class: 'btnrow' },
        prog.vokabeln.length ? h('a', { class: 'btn', href: '#/vokabeln/ueben' }, faellig ? `Üben (${faellig} fällig)` : 'Heute nichts fällig – trotzdem üben') : null),
      h('p', { class: 'small' }, 'So funktioniert es: Richtig beantwortete Karten kommen nach 1, 3, 7, 14 und 30 Tagen wieder. Eine falsche Karte kommt gleich wieder und beginnt von vorn. Kurze Runden an vielen Tagen sind besser als eine lange Runde.'),
      prog.vokabeln.length ? h('div', { class: 'optionen' },
        h('label', null, 'Abfragerichtung: ',
          h('select', { onchange: e => { prog.einst.vokRichtung = e.target.value; saveProg(); } },
            [['gemischt', 'gemischt'], ['it', 'Italienisch → Deutsch'], ['de', 'Deutsch → Italienisch']].map(([v, n]) => h('option', { value: v, selected: (prog.einst.vokRichtung || 'gemischt') === v }, n))))) : null));
  }
  const filter = h('input', { id: 'vok-suche', type: 'search', placeholder: 'Karten suchen …', 'aria-label': 'Karten suchen', oninput: () => zeichneListe() });
  function zeichneListe() {
    const q = grundform(filter.value || '');
    const zeilen = prog.vokabeln.filter(v => !q || grundform(v.it + ' ' + v.de + ' ' + v.lekt).includes(q));
    liste.replaceChildren(prog.vokabeln.length ? h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
      h('tr', null, h('th', null, 'Italienisch'), h('th', null, 'Deutsch'), h('th', null, 'Thema'), h('th', null, 'Fach'), h('th', null, 'Aktion')),
      zeilen.map(v => zeile(v)))) : null);
  }
  function zeile(v) {
    const tr = h('tr', null);
    const normal = () => {
      tr.replaceChildren(h('td', { lang: 'it' }, v.it, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + v.it, onclick: () => sprich(v.it) }, '🔊')),
        h('td', null, v.de), h('td', null, v.lekt), h('td', null, FACH_NAMEN[v.box]),
        h('td', { class: 'aktion' },
          h('button', { type: 'button', class: 'btn sec klein', 'aria-label': 'Ändern: ' + v.it, onclick: bearbeiten }, '✎'),
          h('button', { type: 'button', class: 'btn sec klein', 'aria-label': 'Löschen: ' + v.it, onclick: () => {
            prog.vokabeln = prog.vokabeln.filter(x => x !== v); saveProg(); zeichneStatus(); zeichneListe();
          } }, '✕')));
    };
    const bearbeiten = () => {
      const ie = h('input', { type: 'text', value: v.it, lang: 'it', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Italienisch' });
      const id_ = h('input', { type: 'text', value: v.de, 'aria-label': 'Deutsch' });
      const il = h('input', { type: 'text', value: v.lekt, size: 6, 'aria-label': 'Thema' });
      tr.replaceChildren(h('td', null, ie, sonderleiste(ie)), h('td', null, id_), h('td', null, il), h('td', null),
        h('td', { class: 'aktion' },
          h('button', { type: 'button', class: 'btn klein', onclick: () => {
            if (ie.value.trim() && id_.value.trim()) { v.it = ie.value.trim(); v.de = id_.value.trim(); v.lekt = il.value.trim().slice(0, 24); saveProg(); }
            normal();
          } }, 'OK'),
          h('button', { type: 'button', class: 'btn sec klein', onclick: normal }, 'Abbrechen')));
    };
    normal();
    return tr;
  }
  /* Neue Karte */
  const fe = itFeld({ label: 'Italienisches Wort', klasse: 'gap breit', size: 22 }); fe.inp.id = 'vok-it'; const fd = h('input', { id: 'vok-de', type: 'text', class: 'gap breit', 'aria-label': 'Deutsche Übersetzung', autocomplete: 'off', size: 22 });
  const fl = h('input', { id: 'vok-lekt', type: 'text', class: 'gap kurz', 'aria-label': 'Thema (freiwillig)', placeholder: 'z. B. Test 2', maxlength: 24, size: 6, autocomplete: 'off' });
  const hinzu = () => {
    const r = vokHinzu(fe.inp.value, fd.value, fl.value);
    msg.textContent = r === 'ok' ? '✓ Gespeichert.' : r === 'doppelt' ? 'Diese Karte hast du schon.' : 'Bitte beides eintragen: Italienisch und Deutsch.';
    if (r === 'ok') { fe.inp.value = ''; fd.value = ''; fe.inp.focus(); }
    zeichneStatus(); zeichneListe();
  };
  fd.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); hinzu(); } });
  fe.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); fd.focus(); } });
  const neuKarte = h('section', { class: 'card' }, h('h2', null, 'Eigene Karte dazutippen'),
    h('p', { class: 'small' }, 'Tippe ein Wort oder einen kurzen Satz ein, den du dir merken willst. Bei Nomen am besten mit Artikel: „la casa“.'),
    h('div', { class: 'field' }, h('label', { for: 'vok-it' }, 'Italienisch'), fe.inp, fe.leiste),
    h('div', { class: 'field' }, h('label', { for: 'vok-de' }, 'Deutsch (mehrere Bedeutungen mit / trennen)'), fd),
    h('div', { class: 'field' }, h('label', { for: 'vok-lekt' }, 'Thema (freiwillig)'), fl),
    h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: hinzu }, 'Karte speichern')), msg);
  /* Mehrere auf einmal */
  const ta = h('textarea', { class: 'vok-ta', rows: 5, 'aria-label': 'Mehrere Karten', spellcheck: 'false', autocapitalize: 'off', placeholder: 'la casa = das Haus\nil cane = der Hund\nbuongiorno = guten Tag | Grüße' });
  const meldMehr = h('p', { class: 'hint', 'aria-live': 'polite' });
  const mehrere = h('details', { class: 'card' }, h('summary', null, h('strong', null, 'Mehrere Karten auf einmal eintippen')),
    h('p', { class: 'small' }, 'Eine Karte pro Zeile: Italienisch = Deutsch. Das Thema kannst du hinten mit | anhängen.'), ta,
    h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => { const r = vokMehrere(ta.value); meldMehr.textContent = meldeImport(r); if (r.neu) ta.value = ''; zeichneStatus(); zeichneListe(); } }, 'Alle speichern')), meldMehr);
  /* Sichern und mitnehmen */
  const sich = h('textarea', { class: 'vok-ta', rows: 4, 'aria-label': 'Sicherung oder Einfügen', spellcheck: 'false', placeholder: 'Hier den Text einer Sicherung einfügen (beginnt mit ITPV1:)' });
  const meldSich = h('p', { class: 'hint', 'aria-live': 'polite' });
  const sichern = h('details', { class: 'card' }, h('summary', null, h('strong', null, 'Sichern und auf ein anderes Gerät mitnehmen')),
    h('p', { class: 'small' }, 'Die Karten liegen nur in diesem Browser. Mit „Sicherung erzeugen“ bekommst du einen Text, den du an dich schickst und am anderen Gerät hier einfügst. Dabei geht nichts ins Internet, solange du den Text nicht selbst verschickst.'),
    h('div', { class: 'btnrow' },
      h('button', { type: 'button', class: 'btn sec', onclick: e => { sich.value = vokExport(); sich.select(); copyText(sich.value, e.currentTarget); } }, 'Sicherung erzeugen und kopieren'),
      h('button', { type: 'button', class: 'btn', onclick: () => { const r = vokImport(sich.value); meldSich.textContent = meldeImport(r); zeichneStatus(); zeichneListe(); } }, 'Text einlesen')),
    sich, meldSich);
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Vokabeltrainer'),
      h('p', { class: 'lead' }, 'Die Wörter deiner Kapitel, geübt genau dann, wenn du sie fast vergessen hättest.')),
    status, lektionen, neuKarte, mehrere,
    h('section', { class: 'card' }, h('h2', null, 'Deine Karten'), h('div', { class: 'field' }, h('label', { for: 'vok-suche' }, 'Suchen'), filter), liste),
    sichern,
    speichernOk ? null : h('p', { class: 'hint' }, 'Achtung: Dieser Browser erlaubt kein Speichern (privater Modus?). Die Karten gehen beim Schließen verloren.'));
  app.append(wrap);
  zeichneStatus(); zeichneListe();
}

/* Üben ------------------------------------------------------------------------------- */
function vokBewerten(v, eingabe, richtung) {
  const sprache = richtung === 'it' ? 'de' : 'it';                     /* richtung = Sprache der Frage */
  const loesungen = alternativen(sprache === 'it' ? v.it : v.de, sprache);
  return pruefeAntwort(eingabe, loesungen, false, sprache === 'de');
}
async function vokUeben(q) {
  document.title = 'Vokabeln üben – Italienisch-Lernpfad';
  await ttsWarten(600);
  const t = heute();
  const thema = BY[q.get('k')] && BY[q.get('k')].karten ? BY[q.get('k')] : null;
  let kandidaten = prog.vokabeln.filter(v => v.faellig <= t).sort((a, b) => a.faellig - b.faellig || a.box - b.box);
  const alle = q.get('alle') === '1' || !kandidaten.length;
  if (alle) kandidaten = shuffle(prog.vokabeln);
  if (thema) {                                   /* ein Kapitel: erst Fälliges, dann Neues, dann der Rest */
    const rang = v => !prog.vokabeln.includes(v) ? 1 : v.faellig <= t ? 0 : 2;
    kandidaten = lektionsKarten(thema).sort((a, b) => rang(a) - rang(b) || a.box - b.box);
  }
  const n = alle && !thema ? 10 : 15;
  const queue = shuffle(kandidaten.slice(0, n)).map(v => ({ v, retry: false }));
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/vokabeln' }, '← Vokabeltrainer'));
  if (!queue.length) { app.append(head, h('p', null, 'Du hast noch keine Karten.'), h('a', { class: 'btn', href: '#/vokabeln' }, 'Kapitel auswählen')); return; }
  const stat = { richtig: 0, fast: 0, falsch: 0 }, summe = queue.length;
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const wahl = prog.einst.vokRichtung || 'gemischt';
  function fertig() {
    saveProg();
    const faellig = prog.vokabeln.filter(v => v.faellig <= heute()).length;
    const neue = thema ? lektionsKarten(thema).filter(v => !prog.vokabeln.includes(v)).length : 0;
    wrap.replaceChildren(head, h('div', { class: 'card' },
      begleiter(stat.falsch === 0 ? 'Molto bene! Alles gewusst oder fast.' : 'Gut gemacht! Die schwierigen Karten kommen bald wieder, dann sitzen sie.', stat.falsch === 0 ? 'jubel' : null),
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${stat.richtig} richtig · ≈ ${stat.fast} fast richtig · ✗ ${stat.falsch} nicht gewusst (von ${summe} Karten).`),
      h('p', null, thema ? (neue ? (neue === 1 ? 'In diesem Kapitel wartet noch eine neue Karte.' : `In diesem Kapitel warten noch ${neue} neue Karten.`) : 'Du hast alle Karten dieses Kapitels schon geübt.') : faellig ? `Heute sind noch ${faellig} Karten fällig.` : 'Für heute ist nichts mehr fällig.'),
      h('div', { class: 'btnrow' },
        thema || faellig ? h('a', { class: 'btn', href: '#/vokabeln/ueben' + (thema ? '?k=' + thema.id : ''), onclick: () => setTimeout(route, 0) }, thema ? 'Weiter mit diesem Kapitel' : 'Noch eine Runde') : null,
        h('a', { class: 'btn sec', href: '#/vokabeln' }, 'Zum Vokabeltrainer'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const k = queue[i], v = k.v;
    const richtung = /[+=→]/.test(v.it) ? 'it' : wahl === 'gemischt' ? (Math.random() < 0.5 ? 'it' : 'de') : wahl;      /* Sprache der Frage */
    const frageIt = richtung === 'it';
    const f = itFeld({ label: frageIt ? 'Deutsche Übersetzung' : 'Italienisch', klasse: 'gap breit', size: 22, lang: frageIt ? 'de' : 'it' });
    const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    const vgl = h('div');
    let geprueft = false, zweite = false;
    const weiter = () => { i++; step(); };
    function auswerten(wusste) {
      if (geprueft) return weiter();
      if (wusste === undefined && !f.inp.value.trim())   /* „Weiß ich nicht“ braucht keine Eingabe */ { hint.textContent = 'Tippe deine Antwort ein (oder wähle „Weiß ich nicht“).'; return; }
      let r = wusste === false ? { stufe: 'falsch', soll: frageIt ? v.de : v.it } : vokBewerten(v, f.inp.value, richtung);
      const sprache = frageIt ? 'de' : 'it', gesucht = frageIt ? v.de : v.it;
      if (wusste !== false && r.stufe === 'falsch' && istSynonym(f.inp.value, gesucht, frageIt ? v.it : v.de, sprache,
        THEMEN.flatMap(th => kartenEinzeln(th.karten)).concat(prog.vokabeln.map(x => [x.it, x.de])))) {
        if (!zweite) {                                    /* gleichbedeutend: nicht werten, noch ein Versuch mit kleinem Tipp */
          zweite = true;
          const kern = alternativen(gesucht, sprache)[0].replace(OHNE_ARTIKEL, ''), n = kern.split(/\s+/).length;
          fb.className = 'feedback part';
          fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, 'denk', true)),
            h('strong', null, '≈ Auch richtig! '), `„${f.inp.value.trim()}“ passt von der Bedeutung. Gesucht ist hier aber ein anderes Wort. Tipp: ${n === 1 ? 'ein Wort' : n + ' Wörter'}, beginnt mit „${kern[0]}“. Du hast eine zweite Chance.`);
          hint.textContent = '';
          f.inp.value = ''; f.inp.focus();
          return;
        }
        r = { stufe: 'fast', soll: gesucht, was: 'synonym' };
      }
      geprueft = true;
      if (!prog.vokabeln.includes(v)) prog.vokabeln.push(v);
      f.inp.disabled = true; f.leiste.sperren();
      f.inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const soll = frageIt ? v.de : v.it;
      if (!k.retry) {
        if (r.stufe === 'richtig') { v.box = Math.min(5, v.box + 1); v.faellig = heute() + INTERVALL[v.box]; v.ok++; stat.richtig++; }
        else if (r.stufe === 'fast') { v.faellig = heute() + 1; v.ok++; stat.fast++; }
        else { v.box = 0; v.faellig = heute(); v.fa++; stat.falsch++; queue.push({ v, retry: true }); }
      } else if (r.stufe !== 'falsch') v.faellig = heute() + 1;
      else queue.push({ v, retry: true });
      saveProg();
      fb.className = 'feedback ' + (r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, r.stufe === 'richtig' ? 'jubel' : r.stufe === 'falsch' ? 'trost' : 'denk', true)),
        h('strong', null, r.stufe === 'richtig' ? '✓ Richtig! ' : r.stufe === 'fast' ? '≈ Fast richtig. ' : '✗ Nicht gewusst. '),
        r.was === 'synonym' ? 'Deine Antwort passt von der Bedeutung, gesucht war aber ein anderes Wort. ' : r.stufe === 'fast' ? fastHinweis(r) : '', h('span', { lang: frageIt ? 'de' : 'it' }, 'Lösung: ', h('strong', null, soll), /[.!?…]$/.test(soll) ? ' ' : '. '),
        h('span', { class: 'small' }, `Dieses Wort: ${v.it} = ${v.de}`), ' ', sprechKnoepfe(v.it, true));
      const marken = wusste === false || r.was === 'synonym' ? null : vergleichNode(f.inp.value, [soll, ...alternativen(soll, frageIt ? 'de' : 'it')], false, r.stufe, frageIt ? 'de' : 'it');
      if (marken) vgl.replaceChildren(marken);
      btnPruefen.textContent = i + 1 >= queue.length ? 'Fertig' : 'Weiter';
      btnPruefen.focus();
    }
    const btnPruefen = h('button', { type: 'button', class: 'btn', onclick: () => auswerten() }, 'Prüfen');
    const btnWeissNicht = h('button', { type: 'button', class: 'btn sec', onclick: () => { if (!geprueft) auswerten(false); } }, 'Weiß ich nicht');
    f.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); auswerten(); } });
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Karte ${Math.min(i + 1, summe)} von ${summe}`), thema ? h('span', { class: 'small' }, lektName(thema)) : null, k.retry ? h('span', { class: 'small' }, 'noch einmal') : null),
      h('div', { class: 'bar' }, h('span', { style: `width:${(Math.min(i, summe) / summe) * 100}%` })),
      h('div', { class: 'ex' },
        h('p', { class: 'ex-frage' }, frageIt ? 'Was heißt das auf Deutsch?' : 'Wie sagt man das auf Italienisch?'),
        h('p', { class: 'vok-itage', lang: frageIt ? 'it' : 'de' }, frageIt ? v.it : v.de),
        frageIt ? h('p', null, sprechKnoepfe(v.it)) : null,
        f.inp, frageIt ? null : f.leiste, fb, vgl),
      hint, h('div', { class: 'btnrow' }, btnPruefen, btnWeissNicht));
    if (window.matchMedia('(hover:hover)').matches) f.inp.focus();
  }
  step();
}
