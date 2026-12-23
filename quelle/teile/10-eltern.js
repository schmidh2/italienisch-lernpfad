/* ==========================================================================
   TEIL 10: LERNPARTNER:IN-MODUS (zu zweit abfragen, auch ohne Italienisch zu können), Aussprache-Spickzettel, Vorlesen einstellen
   Die Karten stammen aus den Kapiteln (eigene, erfundene Wörter und Sätze) und aus den eigenen Vokabeln der abgefragten Person.
   ========================================================================== */
const MODI = [['de', 'Ich lese Deutsch vor, mein Gegenüber sagt es auf Italienisch'], ['it', 'Ich spiele Italienisch ab, mein Gegenüber übersetzt'], ['gemischt', 'Gemischt']];
const kartenSchluessel = k => grundform(k.it) + '|' + grundform(k.de);

function elternKarten(ids, mitEigenen, nurSchwer) {
  const karten = [];
  ids.forEach(id => { const t = BY[id]; if (t && t.karten) t.karten.forEach(([it, de]) => karten.push({ it, de, quelle: t.titel })); });
  if (mitEigenen) prog.vokabeln.forEach(v => karten.push({ it: v.it, de: v.de, quelle: 'Eigene Vokabeln' }));
  const schwer = new Set(prog.eltern.schwer || []);
  const uniq = new Map(); karten.forEach(k => { if (!uniq.has(kartenSchluessel(k))) uniq.set(kartenSchluessel(k), k); });
  const alle = [...uniq.values()];
  return nurSchwer ? alle.filter(k => schwer.has(kartenSchluessel(k))) : alle;
}

function elternPage() {
  document.title = 'Lernpartner:in – Italienisch-Lernpfad';
  const verf = THEMEN.filter(verfuegbar);
  const gew = new Set((prog.eltern.kapitel || verf.map(t => t.id)).filter(id => BY[id] && verfuegbar(BY[id])));
  const eig = h('input', { type: 'checkbox', checked: prog.eltern.eigene !== false, id: 'e-eig' });
  const schwer = h('input', { type: 'checkbox', checked: false, id: 'e-schwer' });
  const nr = (prog.eltern.schwer || []).length;
  const modus = h('select', { id: 'e-modus', 'aria-label': 'Art der Abfrage' }, MODI.map(([v, n]) => h('option', { value: v, selected: richtungWahl() === v }, n)));
  const anzahl = h('select', { id: 'e-n', 'aria-label': 'Anzahl der Karten' }, [[10, '10 Karten'], [20, '20 Karten'], [0, 'alle Karten']].map(([v, n]) => h('option', { value: v, selected: (prog.eltern.n ?? 10) === v }, n)));
  const wahl = h('div', { class: 'checks' }, verf.map(t => {
    const cb = h('input', { type: 'checkbox', checked: gew.has(t.id), onchange: () => { if (cb.checked) gew.add(t.id); else gew.delete(t.id); } });
    return h('label', null, cb, h('span', null, `${t.label}: ${t.titel} `, h('span', { class: 'small' }, `(${(t.karten || []).length} Karten)`)));
  }));
  const start = () => {
    prog.eltern.kapitel = [...gew]; prog.eltern.eigene = eig.checked; prog.einst.vokRichtung = modus.value; prog.eltern.n = +anzahl.value; saveProg();
    location.hash = '#/eltern/abfrage?k=' + [...gew].join(',') + '&eig=' + (eig.checked ? 1 : 0) + '&m=' + modus.value + '&n=' + anzahl.value + (schwer.checked ? '&schwer=1' : '');
  };
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Lernpartner:in'),
      h('p', { class: 'lead' }, 'Zu zweit abfragen, auch wenn du selbst kein Italienisch kannst (Mitschüler:in, Familie, Freund:in): Die Seite zeigt dir die Lösung, die deutsche Übersetzung und liest das Italienische vor. Du musst nichts Italienisches selbst aussprechen.')),
    h('section', { class: 'card' }, h('h2', null, 'So geht’s'),
      h('ol', null,
        h('li', null, 'Du wählst, was abgefragt wird, und startest.'),
        h('li', null, 'Du liest das Deutsche vor oder spielst das Italienische mit 🔊 ab. Die abgefragte Person antwortet laut oder schreibt auf.'),
        h('li', null, 'Mit „Lösung zeigen“ siehst du die richtige Antwort und kannst sie dir vorlesen lassen. Danach tippst du auf „Gewusst“ oder „Nochmal“.'),
        h('li', null, 'Nicht gewusste Karten kommen am Ende der Runde noch einmal und werden für später gemerkt.')),
      h('p', { class: 'small' }, 'Keine Spracherkennung, keine Aufnahme: Ob die Aussprache stimmt, entscheidest du nach dem Anhören. Was nicht gewusst wurde, wird nur in diesem Browser gespeichert.')),
    h('section', { class: 'card' }, h('h2', null, 'Abfrage zusammenstellen'),
      h('div', { class: 'field' }, h('label', { for: 'e-modus' }, 'Art der Abfrage'), modus),
      h('fieldset', { class: 'field' }, h('legend', null, 'Kapitel'), wahl),
      h('div', { class: 'checks' }, h('label', null, eig, h('span', null, `Auch die eigenen Vokabeln der abgefragten Person (${prog.vokabeln.length} Karten)`)),
        h('label', null, schwer, h('span', null, `Nur Karten, die zuletzt nicht gewusst wurden (${nr})`))),
      h('div', { class: 'field' }, h('label', { for: 'e-n' }, 'Wie viele?'), anzahl),
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: start }, 'Abfrage starten'))),
    h('section', { class: 'card' }, h('h2', null, 'Weitere Hilfen'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn sec', href: '#/eltern/aussprache' }, 'Aussprache-Spickzettel'),
        h('a', { class: 'btn sec', href: '#/vorlesen' }, 'Vorlesen einstellen (Stimme, Tempo)'))),
    h('section', { class: 'card' }, h('h2', null, 'Worum geht es in den Kapiteln?'),
      h('p', { class: 'small' }, 'Kurz erklärt, worum es in jedem Kapitel geht und worauf du beim Abfragen oder Mitlernen achten kannst.'),
      verf.map(t => h('details', { class: 'eltern-det' }, h('summary', null, h('strong', null, `${t.label}: ${t.titel}`)),
        h('p', null, t.kurz), t.eltern ? h('div', { html: t.eltern }) : null, h('p', null, h('a', { href: '#/thema/' + t.id }, 'Zum Kapitel'))))));
}

function elternAbfrage(q) {
  document.title = 'Abfragen – Italienisch-Lernpfad';
  const ids = (q.get('k') || '').split(',').filter(id => BY[id] && verfuegbar(BY[id]));
  const modus = q.get('m') || richtungWahl();
  let n = +(q.get('n') || 10);
  let alle = elternKarten(ids, q.get('eig') !== '0', q.get('schwer') === '1');
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Lernpartner:in'));
  if (!alle.length) {
    app.append(head, h('div', { class: 'card' }, h('p', null, q.get('schwer') === '1' ? 'Es gibt noch keine Karten, die nicht gewusst wurden. Starte zuerst eine normale Abfrage.' : 'Für diese Auswahl gibt es keine Karten.'), h('a', { class: 'btn', href: '#/eltern' }, 'Auswahl ändern')));
    return;
  }
  alle = shuffle(alle);
  if (n > 0) alle = alle.slice(0, n);
  const queue = alle.map(k => ({ k, retry: false }));
  const summe = queue.length, gewusst = [], nochmal = [];
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const schwerSet = new Set(prog.eltern.schwer || []);
  function fertig() {
    prog.eltern.schwer = [...schwerSet]; saveProg();
    wrap.replaceChildren(head, h('div', { class: 'card' },
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${gewusst.length} gewusst · ✗ ${nochmal.length} nicht gewusst (von ${summe} Karten).`),
      nochmal.length ? h('div', null, h('p', null, 'Das sollte noch einmal angeschaut werden:'),
        h('ul', null, nochmal.map(k => h('li', null, h('span', { lang: 'it' }, k.it), ' = ' + k.de, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + k.it, onclick: () => sprich(k.it) }, '🔊'))))) : h('p', null, 'Molto bene! Alles gewusst.'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: location.hash, onclick: () => setTimeout(route, 0) }, 'Noch eine Runde'),
        h('a', { class: 'btn sec', href: '#/eltern' }, 'Auswahl ändern'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const { k, retry } = queue[i];
    const richtung = modus === 'gemischt' ? (Math.random() < 0.5 ? 'de' : 'it') : modus;       /* Sprache der Frage */
    const frageDe = richtung === 'de';
    let offen = false;
    const loes = h('div', { class: 'loesung', hidden: true, 'aria-live': 'polite' },
      h('p', { class: 'gross', lang: 'it' }, k.it), h('p', null, 'Deutsch: ', h('strong', null, k.de)), h('p', null, sprechKnoepfe(k.it)));
    const urteil = h('div', { class: 'btnrow', hidden: true },
      h('button', { type: 'button', class: 'btn ok', onclick: () => { schwerSet.delete(kartenSchluessel(k)); if (!retry) gewusst.push(k); i++; step(); } }, '✓ Gewusst'),
      h('button', { type: 'button', class: 'btn sec nok', onclick: () => {
        schwerSet.add(kartenSchluessel(k));
        if (!retry) { nochmal.push(k); queue.push({ k, retry: true }); }
        i++; step();
      } }, '✗ Nochmal'));
    const zeigen = h('button', { type: 'button', class: 'btn', onclick: () => {
      loes.hidden = false; urteil.hidden = false; zeigen.hidden = true; offen = true;
      sprich(k.it);
    } }, 'Lösung zeigen');
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Karte ${Math.min(i + 1, queue.length)} von ${queue.length}`), retry ? h('span', { class: 'small' }, 'noch einmal') : h('span', { class: 'small' }, k.quelle)),
      h('div', { class: 'bar' }, h('span', { style: `width:${(i / queue.length) * 100}%` })),
      h('div', { class: 'ex karte-el' },
        frageDe
          ? [h('p', { class: 'ex-frage' }, 'Lies das laut vor. Dein Gegenüber sagt es auf Italienisch:'), h('p', { class: 'vok-itage' }, k.de)]
          : [h('p', { class: 'ex-frage' }, 'Spiel das Italienische ab. Dein Gegenüber sagt, was es auf Deutsch heißt:'), h('p', null, sprechKnoepfe(k.it))],
        loes),
      h('div', { class: 'btnrow' }, zeigen), urteil);
  }
  step();
}

/* Aussprache-Spickzettel (Standarditalienisch) -------------------------------------------------- */
const AUSSPRACHE = [
  ['a, i, u', 'wie im Deutschen, klar und deutlich', 'casa, vino, luna'],
  ['e, o', 'offen oder geschlossen, je nach Wort; hör genau hin', 'bene, sera, sole, cosa'],
  ['ce, ci', 'wie „tsche, tschi“', 'cena, cinema'],
  ['cia, cio, ciu', 'wie „tscha, tscho, tschu“, das i hört man meist nicht', 'ciao, cioccolata'],
  ['ca, co, cu', 'wie „ka, ko, ku“', 'casa, come, cucina'],
  ['che, chi', 'wie „ke, ki“: das h macht das c hart', 'che, chiave'],
  ['ge, gi', 'wie „dsch“ in „Dschungel“', 'gelato, giraffa'],
  ['gia, gio, giu', 'wie „dscha, dscho, dschu“, das i hört man meist nicht', 'giallo, giorno, giugno'],
  ['ghe, ghi', 'wie „ge, gi“ in „Geige“', 'spaghetti, ghiaccio'],
  ['gli', 'ein Laut: l und j gleichzeitig, die Zunge liegt am Gaumen', 'famiglia, luglio'],
  ['gn', 'wie „nj“ in „Champagner“', 'gnocchi, bagno'],
  ['sce, sci', 'wie deutsches „sch“', 'uscire, scendere'],
  ['sche, schi', 'wie „ske, ski“', 'bruschetta, schiena'],
  ['z, zz', 'wie „ts“ (pizza); in manchen Wörtern wie ein „ds“ mit Stimme (zero)', 'pizza, stazione, zero'],
  ['s am Anfang vor Vokal, ss', 'scharfes „s“ wie in „Bus“', 'sole, rosso'],
  ['s zwischen Vokalen', 'oft mit Stimme (summend) wie im englischen „rose“', 'rosa, musica'],
  ['Doppelkonsonanten', 'den Laut länger halten: Das ändert die Bedeutung', 'nonno, nono, sette, sete'],
  ['h', 'ist stumm', 'ho, hai, hanno'],
  ['r', 'mit der Zungenspitze gerollt', 'Roma, amore, birra'],
  ['qu', 'wie „ku“ mit einem w-artigen u', 'quattro, quando'],
  ['Betonung', 'meist auf der vorletzten Silbe; ein Akzent am Ende zieht sie auf die letzte', 'amico, città, perché']
];
function ausspracheSeite() {
  document.title = 'Aussprache-Spickzettel – Italienisch-Lernpfad';
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Lernpartner:in')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Aussprache-Spickzettel'),
      h('p', { class: 'lead' }, 'Italienisch wird fast so gesprochen, wie es geschrieben wird, wenn man ein paar Regeln kennt. Mit 🔊 hörst du jedes Beispiel, mit 🐢 geht es langsamer (am Gerät installierte Stimme).')),
    h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
      h('tr', null, h('th', null, 'Schreibung'), h('th', null, 'Klingt wie'), h('th', null, 'Beispiel')),
      AUSSPRACHE.map(([b, k, bsp]) => h('tr', null, h('td', { lang: 'it' }, b), h('td', null, k),
        h('td', { lang: 'it' }, bsp.split(', ').flatMap((w, ix) => [ix ? ', ' : '', w, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + w, onclick: () => sprich(w) }, '🔊')])))))),
    h('section', { class: 'card' }, h('h2', null, 'Wichtige Hinweise'),
      h('ul', { html: [
        `Sprich jeden Vokal deutlich aus, auch am Wortende: ${V('amico')}, ${V('amica')}, ${V('amici')}, ${V('amiche')}. Am letzten Vokal hörst du, ob es um einen Burschen, ein Mädchen oder um mehrere geht.`,
        `Der Akzent unterscheidet Wörter: ${V('e')} (und) und ${V('è')} (ist), ${V('si')} (man, sich) und ${V('sì')} (ja), ${V('da')} (von) und ${V('dà')} (gibt).`,
        `Doppelte Konsonanten wirklich länger halten: ${V('pala')} (Schaufel) und ${V('palla')} (Ball), ${V('casa')} (Haus) und ${V('cassa')} (Kasse).`
      ].map(x => `<li>${x}</li>`).join('') })));
}

/* Vorlesen einstellen ------------------------------------------------------------------------------ */
async function vorlesenPage() {
  document.title = 'Vorlesen einstellen – Italienisch-Lernpfad';
  await ttsWarten(1200);
  const test = 'Ciao, mi chiamo Sara. E tu, come ti chiami?';
  const wrap = h('div');
  const lang = h('input', { type: 'checkbox', id: 'v-lang', checked: !!prog.einst.langsam, onchange: e => { prog.einst.langsam = e.target.checked; saveProg(); } });
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Vorlesen einstellen'),
      h('p', { class: 'lead' }, 'Das Vorlesen läuft ganz auf diesem Gerät. Dafür braucht es eine installierte italienische Stimme (am besten für Italien, „it-IT“).')));
  if (!hatSynth) wrap.append(h('div', { class: 'bald-box' }, 'Dieser Browser kann nicht vorlesen. Probiere Safari am iPad oder einen aktuellen Browser am Computer.'));
  else if (!TTS.bereit) wrap.append(h('div', { class: 'bald-box' }, h('strong', null, 'Keine italienische Stimme gefunden. '),
    TTS.fremde ? `Es gibt ${TTS.fremde} italienische Online-Stimme(n), die diese Seite aus Datenschutzgründen nicht benutzt. ` : '',
    'So installierst du eine: iPad oder iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Italienisch → eine Stimme laden. Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → Stimmen verwalten → Italienisch. Danach diese Seite neu laden.'));
  else {
    const v = gewaehlteStimme();
    const sel = h('select', { id: 'v-sel', 'aria-label': 'Stimme', onchange: e => { prog.einst.stimme = e.target.value; saveProg(); } },
      TTS.stimmen.map(s => h('option', { value: s.voiceURI, selected: s === v }, `${s.name} (${s.lang})`)));
    wrap.append(h('section', { class: 'card' }, h('h2', null, 'Stimme'),
      h('div', { class: 'field' }, h('label', { for: 'v-sel' }, 'Italienische Stimme auf diesem Gerät'), sel),
      TTS.stimmen.some(s => spLang(s) === 'it-it') ? null : h('p', { class: 'small' }, 'Tipp: Eine Stimme für Italien (it-IT) klingt am vertrautesten und passt zum Standarditalienisch im Unterricht. Du kannst eine nachladen (siehe oben).'),
      TTS.stimmen.length > 1 ? h('div', { class: 'field' }, h('label', { for: 'v-sel2' }, 'Zweite Stimme (für Gespräche in den Hörübungen)'),
        h('select', { id: 'v-sel2', 'aria-label': 'Zweite Stimme', onchange: e => { prog.einst.stimme2 = e.target.value; saveProg(); } },
          h('option', { value: '', selected: !prog.einst.stimme2 }, 'automatisch'),
          TTS.stimmen.map(s => h('option', { value: s.voiceURI, selected: s.voiceURI === prog.einst.stimme2 }, `${s.name} (${s.lang})`)))) : null,
      h('div', { class: 'checks' }, h('label', null, lang, h('span', null, 'Immer langsam sprechen (für die 🔊-Knöpfe im Text)'))),
      h('p', null, 'Probiere die vier Tempostufen der Hörübungen aus:'),
      h('p', null, tempoKnoepfe([{ wer: 'A', text: test }, { wer: 'B', text: 'Ciao, io sono Max. Piacere!' }])),
      h('p', { class: 'small' }, TTS.fremde ? `Nicht benutzt: ${TTS.fremde} Online-Stimme(n) (Datenschutz).` : 'Es werden nur Stimmen benutzt, die auf dem Gerät installiert sind.')));
  }
  wrap.append(h('p', { class: 'small' }, 'Hörst du nichts? Am iPad: Lautstärke prüfen und den Stummschalter (oder im Kontrollzentrum die Stummschaltung) ausschalten. Das Vorlesen braucht kein Internet.'),
    h('p', null, h('a', { class: 'btn sec', href: '#/eltern' }, 'Zum Lernpartner:in-Modus')));
  app.append(wrap);
}
