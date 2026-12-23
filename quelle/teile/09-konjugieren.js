/* ==========================================================================
   TEIL 9: KONJUGATIONSTRAINER (Presente)
   Tabelle zum Lernen und Training mit Wiederholung in Abständen je Verb und Person (prog.konj).
   ========================================================================== */
const ENDUNGEN = { are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'], isc: ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'] };
const konjKey = (v, p) => v.id + ':' + p;
function gewaehlteVerben() {
  const g = (prog.einst.konjVerben || ['essere', 'avere', 'chiamarsi', 'parlare']).filter(x => VERB_BY[x]);
  return g.length ? g : ['essere'];
}
/* Form mit hervorgehobener Endung (nur bei regelmäßigen Verben) */
function formHtml(v, i) {
  const f = v.formen[i];
  if (v.zeit !== 'Presente' || !ENDUNGEN[v.typ]) return esc(f);
  const e = ENDUNGEN[v.typ][i], st = f.slice(0, f.length - e.length);
  return esc(st) + '<span class="endung">' + esc(e) + '</span>';
}
function konjTabelle(v) {
  return h('div', { class: 'tablewrap' }, h('table', { class: 'reg konj' },
    h('caption', null, h('strong', { lang: 'it' }, v.inf), ' = ' + v.de + ` · ${v.zeit}` + (v.typ === 'isc' ? ' (regelmäßig mit -isc-, Verb auf -ire)' : ENDUNGEN[v.typ] ? ` (regelmäßig, Verb auf -${v.typ})` : v.typ === 'rückbezüglich' ? ' (rückbezüglich: das kleine Wort davor gehört dazu)' : /^Besonderheit/.test(v.typ) ? ' (fast regelmäßig: ' + v.typ.replace(/^Besonderheit \(|\)$/g, '') + ')' : ' (unregelmäßig: diese Formen musst du lernen)')),
    h('tr', null, h('th', null, 'Person'), h('th', null, 'Form'), h('th', null, 'Deutsch'), h('th', { 'aria-label': 'Vorlesen' }, '🔊')),
    PERSONEN.map((pe, i) => h('tr', null, h('td', { lang: 'it' }, pe), h('td', { lang: 'it', class: 'form', html: formHtml(v, i) }), h('td', null, (deutscheFormen(v) || PERS_DE)[i]),
      h('td', null, h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + mitPronomen(formSprechen(v.formen[i]), i), onclick: () => sprich(mitPronomen(formSprechen(v.formen[i]), i)) }, '🔊'))))));
}

function konjugierenPage() {
  document.title = 'Konjugieren – Italienisch-Lernpfad';
  const gew = new Set(gewaehlteVerben());
  const tabBox = h('div');
  let aktiv = [...gew][0];
  const zeigeTab = inf => { aktiv = inf; tabBox.replaceChildren(konjTabelle(VERB_BY[inf]), h('p', { class: 'small' }, 'Beispielsatz: ', h('span', { lang: 'it' }, VERB_BY[inf].bsp[0]), ' ', h('button', { type: 'button', class: 'spk', onclick: () => sprich(VERB_BY[inf].bsp[0]) }, '🔊'))); };
  const chips = h('div');
  const speichere = () => { prog.einst.konjVerben = [...gew]; saveProg(); };
  ZEITEN.forEach(z => {
    const liste = VERBEN.filter(v => v.zeit === z);
    if (!liste.length) return;
    const box = h('div', { class: 'checks verbwahl' });
    liste.forEach(v => {
      const cb = h('input', { type: 'checkbox', checked: gew.has(v.id), onchange: () => { if (cb.checked) gew.add(v.id); else gew.delete(v.id); if (!gew.size) { gew.add(v.id); cb.checked = true; } speichere(); } });
      box.append(h('label', { class: 'verbchip' }, cb, h('span', null, h('strong', { lang: 'it' }, v.inf), ' ', h('span', { class: 'small' }, v.de))));
    });
    chips.append(h('h3', null, z), box);
  });
  const zeigeSel = h('select', { id: 'konj-verb', 'aria-label': 'Verb und Zeit für die Tabelle', onchange: e => zeigeTab(e.target.value) }, ZEITEN.map(z => h('optgroup', { label: z }, VERBEN.filter(v => v.zeit === z).map(v => h('option', { value: v.id }, v.inf + ' – ' + v.de)))));
  zeigeTab(aktiv); zeigeSel.value = aktiv;
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Konjugieren'),
      h('p', { class: 'lead' }, 'Verbformen im Presente lernen und trainieren. Die Endung zeigt dir die Person, darum lässt man im Italienischen das Pronomen meistens weg. Fehlt nur ein Akzent, heißt es „fast richtig“.')),
    h('section', { class: 'card' }, h('h2', null, 'Tabelle ansehen'),
      h('div', { class: 'field' }, h('label', { for: 'konj-verb' }, 'Verb'), zeigeSel), tabBox),
    h('section', { class: 'card' }, h('h2', null, 'Die regelmäßigen Endungen'),
      h('p', { class: 'small' }, 'Bei regelmäßigen Verben nimmst du den Stamm (Infinitiv ohne -are, -ere, -ire) und hängst die Endung an. Manche Verben auf -ire schieben bei io, tu, lui und loro ein -isc- ein.'),
      h('div', { html: tab(['', '-are (parlare)', '-ere (prendere)', '-ire (aprire)', '-ire mit -isc- (finire)'], PERSONEN.map((pe, i) => [E(pe), ...['are', 'ere', 'ire', 'isc'].map(k => '-' + ENDUNGEN[k][i])])) })),
    h('section', { class: 'card' }, h('h2', null, 'Training'),
      h('p', null, 'Wähle die Verben und Zeiten, die du üben willst. Die Auswahl wird gemerkt.'), chips,
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/konjugieren/ueben' }, 'Training starten (12 Fragen)'))));
}

async function konjUeben() {
  document.title = 'Konjugieren üben – Italienisch-Lernpfad';
  await ttsWarten(600);
  const verben = gewaehlteVerben().map(i => VERB_BY[i]);
  const t = heute();
  const paare = verben.flatMap(v => PERS_KURZ.map((_, p) => ({ v, p, k: prog.konj[konjKey(v, p)] })));
  const faellig = shuffle(paare.filter(x => !x.k || x.k.faellig <= t));
  const rest = shuffle(paare.filter(x => x.k && x.k.faellig > t));
  const queue = faellig.concat(rest).slice(0, 12).map(x => Object.assign({ retry: false }, x));
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/konjugieren' }, '← Konjugieren'));
  const summe = queue.length, stat = { richtig: 0, fast: 0, falsch: 0 };
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  function fertig() {
    saveProg();
    wrap.replaceChildren(head, h('div', { class: 'card' },
      begleiter(stat.falsch === 0 ? 'Perfetto! Alle Formen gewusst.' : 'Gut gemacht! Die Formen, die noch nicht sitzen, kommen bald wieder.', stat.falsch === 0 ? 'jubel' : null),
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${stat.richtig} richtig · ≈ ${stat.fast} fast richtig · ✗ ${stat.falsch} falsch (von ${summe} Fragen).`),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: '#/konjugieren/ueben', onclick: () => setTimeout(route, 0) }, 'Noch eine Runde'),
        h('a', { class: 'btn sec', href: '#/konjugieren' }, 'Zur Tabelle'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const k = queue[i], v = k.v, p = k.p;
    const f = itFeld({ label: 'Verbform', klasse: 'gap breit', size: 18 });
    const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    let geprueft = false;
    const key = konjKey(v, p);
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
      if (geprueft) { i++; return step(); }
      if (!f.inp.value.trim()) { hint.textContent = 'Tippe zuerst die Verbform ein.'; return; }
      geprueft = true;
      const r = pruefeAntwort(f.inp.value, formAlternativen(v.formen[p], p), false);
      f.inp.disabled = true; f.leiste.sperren();
      f.inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const c = prog.konj[key] = prog.konj[key] || { box: 0, faellig: heute(), ok: 0, fa: 0 };
      if (!k.retry) {
        if (r.stufe === 'richtig') { c.box = Math.min(5, c.box + 1); c.faellig = heute() + INTERVALL[c.box]; c.ok++; stat.richtig++; }
        else if (r.stufe === 'fast') { c.faellig = heute() + 1; c.ok++; stat.fast++; }
        else { c.box = 0; c.faellig = heute(); c.fa++; stat.falsch++; queue.push({ v, p, retry: true }); }
      } else if (r.stufe === 'falsch') queue.push({ v, p, retry: true });
      saveProg();
      fb.className = 'feedback ' + (r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const satz = mitPronomen(formSprechen(v.formen[p]), p);
      fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, r.stufe === 'richtig' ? 'jubel' : r.stufe === 'falsch' ? 'trost' : 'denk', true)),
        h('strong', null, r.stufe === 'richtig' ? '✓ Richtig! ' : r.stufe === 'fast' ? '≈ Fast richtig. ' : '✗ Nicht ganz. '),
        r.stufe === 'fast' ? fastHinweis(r) : '', h('span', { lang: 'it' }, 'Richtig: ', h('strong', null, satz), '. '),
        v.typ === 'unregelmäßig' ? h('span', { class: 'small' }, 'Dieses Verb ist unregelmäßig. ') : '',
        h('span', { lang: 'it' }, v.bsp[p]), ' ', sprechKnoepfe(v.bsp[p], true));
      btn.textContent = i + 1 >= queue.length ? 'Fertig' : 'Weiter';
      btn.focus();
    } }, 'Prüfen');
    f.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } });
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Frage ${Math.min(i + 1, summe)} von ${summe}`), k.retry ? h('span', { class: 'small' }, 'noch einmal') : null),
      h('div', { class: 'bar' }, h('span', { style: `width:${(Math.min(i, summe) / summe) * 100}%` })),
      h('div', { class: 'ex' },
        h('p', { class: 'ex-frage' }, 'Welche Form ist richtig? (Das Pronomen kannst du weglassen.)'),
        h('p', { class: 'vok-itage' }, h('span', { lang: 'it' }, PERSONEN[p]), ' + ', h('span', { lang: 'it' }, v.inf), h('span', { class: 'small' }, ` (${(deutscheFormen(v) || PERS_DE)[p]} · ${v.zeit})`)),
        f.inp, f.leiste, fb),
      hint, h('div', { class: 'btnrow' }, btn));
    if (window.matchMedia('(hover:hover)').matches) f.inp.focus();
  }
  step();
}
