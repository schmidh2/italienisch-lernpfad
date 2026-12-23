/* ==========================================================================
   TEIL 5: AUFGABEN-ENGINE (5 Grundtypen plus Hören und Diktat)
   Jede Aufgabe ergibt eine Punktzahl von 0 bis 1. Bei Lücken und Diktaten zählt „fast richtig“ (nur ein Akzent
   oder der Apostroph fehlt) als 0,5.
   ========================================================================== */
function exAuswahl(ex, box) {
  let sel = -1, locked = false;
  const order = shuffle(ex.opt.map((_, i) => i));
  const btns = order.map(i => {
    const b = h('button', { type: 'button', class: 'opt', 'aria-pressed': 'false', lang: ex.optLang === 'de' ? 'de' : (ex.optLang === 'it' || sieheItalienisch(ex.opt[i])) ? 'it' : null, onclick: () => {
      if (locked) return;
      sel = i;
      btns.forEach(x => { x.b.classList.toggle('sel', x.i === i); x.b.setAttribute('aria-pressed', String(x.i === i)); });
    } }, ex.opt[i]);
    return { b, i };
  });
  box.append(h('div', { class: 'opts', role: 'group', 'aria-label': 'Antworten' }, btns.map(x => x.b)));
  return {
    answered: () => sel >= 0,
    score: () => sel === ex.ok ? 1 : 0,
    lock: () => { locked = true; },
    reveal: () => btns.forEach(x => { if (x.i === ex.ok) x.b.classList.add('ok'); else if (x.i === sel) x.b.classList.add('bad'); })
  };
}

function exLuecke(ex, box) {
  const teile = ex.satz.split('___');
  const { inp, leiste } = itFeld({ label: ex.diktat ? 'Das hörst du' : 'Lücke', size: ex.diktat ? 28 : Math.max(4, ex.ok[0].length + 1), klasse: ex.diktat ? 'gap lang' : 'gap' });
  if (ex.diktat) box.append(h('p', { class: 'satz' }, inp), leiste);
  else box.append(h('p', { class: 'satz', lang: 'it' }, teile[0], inp, teile[1] || ''), leiste);
  let ergebnis = null;
  const bewerte = () => (ergebnis = pruefeAntwort(inp.value, ex.ok, ex.cs));
  const score = () => { const r = bewerte(); return r.stufe === 'richtig' ? 1 : r.stufe === 'fast' ? FAST_PUNKTE : 0; };
  return {
    answered: () => inp.value.trim() !== '',
    score,
    lock: () => { inp.disabled = true; leiste.sperren(); },
    reveal: () => {
      const r = bewerte();
      inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const vgl = vergleichNode(inp.value, ex.ok, ex.cs, r.stufe, 'it');
      if (vgl) box.append(vgl);
      return r.stufe === 'richtig' ? '' : r.stufe === 'fast' ? fastHinweis(r) : 'Richtig wäre: ' + ex.ok[0] + (/[.!?…]$/.test(ex.ok[0]) ? ' ' : '. ');
    }
  };
}

function exZuordnen(ex, box) {
  const rows = ex.items.map(([text, k]) => {
    const sel = h('select', { 'aria-label': text }, h('option', { value: '' }, '– wählen –'), ex.kat.map((c, i) => h('option', { value: i }, c)));
    const row = h('div', { class: 'zrow' }, h('span', { class: 'ztext', lang: 'it' }, text), sel);
    box.append(row);
    return { row, sel, k };
  });
  const right = r => r.sel.value !== '' && +r.sel.value === r.k;
  return {
    answered: () => rows.every(r => r.sel.value !== ''),
    score: () => rows.filter(right).length / rows.length,
    lock: () => rows.forEach(r => { r.sel.disabled = true; }),
    reveal: () => rows.forEach(r => {
      const ok = right(r);
      r.row.classList.add(ok ? 'ok' : 'bad');
      if (!ok) r.row.append(h('span', { class: 'zl' }, '→ ' + ex.kat[r.k]));
    })
  };
}

function exAnklicken(ex, box) {
  let locked = false;
  const toks = ex.items.map(it => {
    const t = { on: false, ok: !!it.ok };
    t.b = h('button', { type: 'button', class: 'tok' + (ex.block ? ' block' : ''), 'aria-pressed': 'false', lang: 'it', onclick: () => {
      if (locked) return;
      t.on = !t.on; t.b.classList.toggle('sel', t.on); t.b.setAttribute('aria-pressed', String(t.on));
    } }, it.x);
    return t;
  });
  box.append(h('div', { class: ex.block ? 'toks block' : 'toks' }, toks.map(t => t.b)));
  return {
    answered: () => toks.some(t => t.on),
    score: () => {
      const nOk = toks.filter(t => t.ok).length;
      const right = toks.filter(t => t.on && t.ok).length, wrong = toks.filter(t => t.on && !t.ok).length;
      return Math.max(0, (right - wrong) / nOk);
    },
    lock: () => { locked = true; },
    reveal: () => toks.forEach(t => {
      t.b.classList.remove('sel');
      if (t.on && t.ok) t.b.classList.add('ok');
      else if (t.on) t.b.classList.add('bad');
      else if (t.ok) t.b.classList.add('miss');
    })
  };
}

function exSortieren(ex, box) {
  const n = ex.items.length;
  let ans = [], locked = false;
  const order = shuffle(ex.items.map((_, i) => i));
  if (n > 1 && order.every((v, i) => v === i)) order.push(order.shift());
  const inl = ex.inline !== false;
  const pool = h('div', { class: 'sort-pool' + (inl ? ' inline' : '') });
  const out = h(inl ? 'div' : 'ol', { class: 'sort-out' + (inl ? ' inline' : ''), lang: 'it' });
  const hint = h('p', { class: 'small' }, inl ? 'Tippe die Teile in der richtigen Reihenfolge an. Zum Zurücknehmen tippe oben darauf.' : 'Tippe die Sätze in der richtigen Reihenfolge an. Zum Zurücknehmen tippe den Satz in der Liste an.');
  function draw() {
    pool.replaceChildren(...order.filter(i => !ans.includes(i)).map(i =>
      h('button', { type: 'button', class: 'tok' + (inl ? '' : ' block'), lang: 'it', onclick: () => { if (!locked) { ans.push(i); draw(); } } }, ex.items[i])));
    out.replaceChildren(...ans.map((i, p) => {
      const b = h('button', { type: 'button', class: 'tok sel' + (inl ? '' : ' block'), lang: 'it', onclick: () => { if (!locked) { ans.splice(p, 1); draw(); } } }, ex.items[i]);
      return inl ? b : h('li', null, b);
    }));
  }
  draw();
  box.append(hint, pool, out);
  return {
    answered: () => ans.length === n,
    score: () => ans.filter((v, p) => v === p).length / n,
    lock: () => { locked = true; },
    reveal: () => {
      [...out.children].forEach((li, p) => (inl ? li : li.firstChild).classList.add(ans[p] === p ? 'ok' : 'bad'));
      return h('span', null, 'So ist es richtig: ', inl ? h('span', { lang: 'it' }, ex.items.join(' ')) : h('ol', { lang: 'it' }, ex.items.map(s => h('li', null, s))));
    }
  };
}

/* Hörverstehen: Gespräch oder Text, abspielbar in vier Tempostufen, mehrere Fragen. Punkte = Anteil richtiger Antworten. */
function exHoeren(ex, box) {
  const subs = ex.fragen.map((f, i) => {
    const d = h('div', { class: 'hv-frage' });
    d.append(h('p', { class: 'hv-q' }, h('strong', null, (i + 1) + '. '), f.frage));
    const api = exAuswahl({ opt: f.opt, ok: f.ok, optLang: f.optLang }, d);
    box.append(d);
    return api;
  });
  return {
    answered: () => subs.every(a => a.answered()),
    score: () => subs.reduce((s, a) => s + a.score(), 0) / subs.length,
    lock: () => subs.forEach(a => a.lock()),
    reveal: () => {
      subs.forEach(a => a.reveal());
      const n = subs.filter(a => a.score() === 1).length;
      return h('span', null, `${n} von ${subs.length} Fragen richtig. `,
        h('span', { class: 'transkript', lang: 'it' }, ex.zeilen.map(z => h('span', { class: 'tzeile' }, ex.zeilen.some(x => x.wer === 'B') ? h('b', null, z.wer + ': ') : '', z.text, ' '))), ' ');
    }
  };
}

/* Alternative zum Hören (für Menschen, die nicht hören können oder keinen Ton haben): der gesprochene Text zum Aufklappen */
function hoerHilfe(ex) {
  const zeilen = ex.zeilen || [{ wer: 'A', text: ex.audio }];
  const mehr = zeilen.some(z => z.wer === 'B');
  return h('details', { class: 'hoerhilfe' }, h('summary', null, 'Ohne Ton? Text anzeigen'),
    h('p', { lang: 'it' }, zeilen.map(z => h('span', null, mehr ? h('b', null, z.wer + ': ') : '', z.text, ' '))),
    ex.diktat ? h('p', { class: 'small' }, 'Das ist ein Diktat: Wenn du nicht hören kannst, schreibe den Text ab.') : null);
}

function buildEx(ex) {
  const box = h('div', { class: 'ex' });
  box.append(h('p', { class: 'ex-frage' }, ex.frage));
  if (ex.zeige) box.append(h('p', { class: 'zeige', lang: ex.zeigeLang }, ex.zeige));
  if (ex.t === 'hoeren') box.append(h('div', { class: 'audio-zeile hv' }, h('p', { class: 'small' }, 'Du kannst so oft hören, wie du willst. Wähle das Tempo: ▶ normal, 🐢 langsamer, 🐢🐢 langsam, 🐢🐢🐢 sehr langsam.'), tempoKnoepfe(ex.zeilen)));
  else if (ex.audio) box.append(h('p', { class: 'audio-zeile' }, tempoKnoepfe(ex.audio)));
  if (ex.audio) box.append(hoerHilfe(ex));
  const api = ({ auswahl: exAuswahl, luecke: exLuecke, zuordnen: exZuordnen, anklicken: exAnklicken, sortieren: exSortieren, hoeren: exHoeren })[ex.t](ex, box);
  const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  box.append(fb);
  return {
    node: box,
    answered: api.answered,
    score: api.score,
    lock: api.lock,
    reveal() {
      api.lock();
      const extra = api.reveal();
      const s = api.score();
      fb.className = 'feedback ' + (s === 1 ? 'ok' : s > 0 ? 'part' : 'bad');
      fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, s === 1 ? 'jubel' : s === 0 ? 'trost' : 'denk', true)),
        h('strong', null, s === 1 ? '✓ Richtig! ' : s > 0 && ex.t === 'luecke' ? '≈ Fast richtig. ' : s > 0 ? '≈ Teilweise richtig. ' : '✗ Nicht ganz. '), extra || '',
        ex.audio && ex.t !== 'luecke' && ex.t !== 'hoeren' ? h('span', { lang: 'it' }, '„' + ex.audio + '“ ') : '',
        ex.audio && ex.t === 'luecke' && ex.diktat ? h('span', null, 'Gesprochen wurde: „' + ex.audio + '“. ') : '',
        ex.erkl ? h('span', null, ex.erkl) : '');
    }
  };
}

/* Gemeinsamer Ablauf: eine Runde mit Rückmeldung nach jeder Aufgabe --------------------- */
function runner(tasks, onFinish, headNode) {
  let i = 0, cur = null, recorded = false;
  const res = [];
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  function step() {
    const t = tasks[i];
    stopSprich(); cur = buildEx(t.ex); recorded = false;
    const last = i === tasks.length - 1;
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
      if (!recorded) {
        if (!cur.answered()) { hint.textContent = 'Bitte beantworte die Aufgabe zuerst.'; return; }
        res.push({ tid: t.tid, s: cur.score() }); recorded = true; cur.reveal(); btn.textContent = last ? 'Ergebnis ansehen' : 'Weiter';
        return;
      }
      if (last) onFinish(res); else { i++; step(); }
    } }, 'Prüfen');
    wrap.replaceChildren(...[
      headNode,
      h('div', { class: 'runner-head' }, h('strong', null, `Aufgabe ${i + 1} von ${tasks.length}`)),
      h('div', { class: 'bar' }, h('span', { style: `width:${(i / tasks.length) * 100}%` })),
      cur.node, hint, h('div', { class: 'btnrow' }, btn)].filter(Boolean));
    cur.node.querySelectorAll('input').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } }));
    window.scrollTo(0, 0);
    /* Eingabefeld gleich aktivieren (nicht am iPad bei Hör-Aufgaben: dort erst nach dem Zuhören) */
    const f = cur.node.querySelector('input.gap'); if (f && !t.ex.audio && window.matchMedia('(hover:hover)').matches) f.focus();
  }
  step();
}
