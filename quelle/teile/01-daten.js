/* ==========================================================================
   TEIL 1: DATEN (ohne Browser-Zugriff, wird von bauen.mjs auch in Node geprüft)
   Kapitelstruktur, Kurzschreibweisen für Aufgaben, Verben.
   ========================================================================== */

const LERNJAHRE = {
  1: { titel: '1. Lernjahr', frage: 'Italienisch von Anfang an (Niveau A1 bis A2): in vier Etappen vom ersten Gruß bis zur ersten Reise.' }
};
const T = (id, titel, kurz, voraus, etappe) => ({ id, nr: 0, jahr: 1, titel, kurz, voraus: voraus || [], etappe });
/* Eigene Gliederung in vier Etappen: Ankommen, Essen und Trinken, Alltag, Hinaus in die Welt. Die Stelle in dieser Liste bestimmt die Kapitelnummer.
   Die ids sind nur interne Schlüssel für den gespeicherten Lernstand (nicht ändern) und sagen nichts über die Reihenfolge. */
const THEMEN = [
  T('it0', 'Erste Wörter und richtige Aussprache', 'Grüße auf Italienisch, versteh die Ansagen im Unterricht und lies neue Wörter richtig: mit Alphabet und Ausspracheregeln.', [], 'Ankommen'),
  T('it1', 'Das bin ich: Name, Alter, Kontakt', 'Du sagst, wie du heißt, wie alt du bist und was du magst, tauschst Nummern aus und zählst bis 20.', ['it0'], 'Ankommen'),
  T('it3', 'Verben starten: Geburtstag, Monate, Musik', 'Mit essere, avere und den Verben auf -are und -ere bildest du ganze Sätze über Feste und Instrumente. Dazu der bestimmte Artikel, Fragewörter und die Verneinung.', ['it1'], 'Ankommen'),
  T('it2', 'Kleiner Hunger: bestellen und bezahlen', 'Unbestimmter Artikel und Mehrzahl: So holst du dir ein Eis, eine Pizza oder ein Getränk, fragst nach dem Preis und rechnest bis 100.', ['it3'], 'Essen und Trinken'),
  T('it9', 'Einkaufen und kochen: Zutaten und Mengen', 'Wie viel brauchst du wovon? Du kaufst ein, kochst mit anderen und sagst, wie es schmeckt. Mit volere, bere und molto, poco, troppo.', ['it2'], 'Essen und Trinken'),
  T('kul1', 'Landeskunde: Regionen und ihre Küche', 'Warum isst man in Bozen Knödel und in Genua Pesto? Mahlzeiten, Gänge, Spezialitäten und das Verhalten im Lokal.', ['it2'], 'Essen und Trinken'),
  T('it5', 'Menschen beschreiben: Familie, Aussehen, Beruf', 'Besitzwörter, fare und Eigenschaftswörter, die sich anpassen: Du erzählst, wer zu dir gehört, wie diese Menschen aussehen und was sie arbeiten.', ['it2'], 'Alltag'),
  T('it4', 'Schulalltag: Räume, Fächer, Uhrzeit', 'Was gibt es in deiner Schule und wann beginnt der Unterricht? c’è / ci sono, Verben auf -ire, die Präpositionen a, di, in, su, Uhrzeit und Wochentage.', ['it5'], 'Alltag'),
  T('it8', 'Vom Aufstehen bis zum Schlafengehen', 'Rückbezügliche Verben, dovere und potere: Du beschreibst, was du wann tust, und machst daraus einen Blogpost über deinen Tag.', ['it4'], 'Alltag'),
  T('it7', 'Zimmer und Möbel: Wo steht was?', 'Du beschreibst deine Wohnung und dein Zimmer: Ortsangaben, Präpositionen mit Artikel und der Unterschied zwischen c’è und è.', ['it4'], 'Alltag'),
  T('it6', 'Freizeit: Hobbys, Verabredungen, Interview', 'Du fragst andere nach ihren Hobbys, machst etwas aus, sagst zu oder ab und verneinst doppelt. Mit piacere, andare und uscire.', ['it8'], 'Hinaus in die Welt'),
  T('kul2', 'Landeskunde: Karte, Leute, Feste im Jahr', 'Wo liegt Turin, wer ist die Befana und woher kommst du? Städte, Nationalitäten, Feiertage und deine Meinung: Meer oder Berge?', ['it6'], 'Hinaus in die Welt'),
  T('it10', 'Unterwegs: Verkehrsmittel, Weg, Quartier', 'Du wählst Reiseziel und Verkehrsmittel, fragst nach dem Weg, schreibst eine Anfrage an ein Quartier und meldest dich dort an.', ['it7', 'kul2'], 'Hinaus in die Welt')
];
const SYMBOL = { it0: '🗣️', it1: '👋', it3: '🎂', it2: '🍨', it9: '🍅', kul1: '🍝', it5: '👨‍👩‍👧', it4: '🎒', it8: '⏰', it7: '🛏️', it6: '💃', kul2: '🗺️', it10: '🏖️' };
/* Dekoration: der schiefe Turm von Pisa (Linienzeichnung, hell), nur Schmuck */
const TURM_SVG = '<svg viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true" fill="#E3F1E9" stroke="#BBDCCA" stroke-width="2" stroke-linejoin="round"><g transform="rotate(6 50 197)"><rect x="38" y="20" width="24" height="24" rx="2"/><rect x="33" y="44" width="34" height="6"/>' + [50, 74, 98, 122, 146].map(y => `<rect x="30" y="${y}" width="40" height="20"/><rect x="27" y="${y + 20}" width="46" height="4"/><path d="M34 ${y + 20} v-9 a3.5 3.5 0 0 1 7 0 v9 M46.5 ${y + 20} v-9 a3.5 3.5 0 0 1 7 0 v9 M59 ${y + 20} v-9 a3.5 3.5 0 0 1 7 0 v9" fill="none"/>`).join('') + '<rect x="28" y="170" width="44" height="27"/></g></svg>';
THEMEN.forEach((t, i) => {
  t.nr = i;
  t.label = i ? 'Kapitel ' + i : 'Start';
  t.lvl = String(i);
});
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
const verfuegbar = t => !!(t && t.pool && t.pool.length);

/* Kurzschreibweisen für Aufgaben ------------------------------------------ */
/* A = Auswahl (opt[ok] ist richtig), L = Lücke (Eingabe), Z = Zuordnen, K = Wörter anklicken, S = Sortieren.
   H = Hören und wählen (Italienisch wird vorgelesen), D = Diktat (hören und tippen).                              */
const A = (frage, opt, ok, erkl) => ({ t: 'auswahl', frage, opt, ok, erkl });
const L = (satz, ok, erkl, frage, cs) => ({ t: 'luecke', frage: frage || 'Ergänze die Lücke.', satz, ok: [].concat(ok), erkl, cs });
const Z = (frage, kat, items, erkl) => ({ t: 'zuordnen', frage, kat, items, erkl });
/* Wörter durch Leerzeichen getrennt; richtige Wörter mit *Sternen* markieren */
const K = (frage, satz, erkl) => ({ t: 'anklicken', frage, erkl,
  items: satz.split(' ').map(w => w.includes('*') ? { x: w.replace(/\*/g, ''), ok: true } : { x: w, ok: false }) });
/* Teile in der richtigen Reihenfolge; inline = Teile nebeneinander (Wörter), sonst untereinander */
const S = (frage, items, erkl, inline) => ({ t: 'sortieren', frage, items, erkl, inline: inline !== false });
/* H: Italienisch wird vorgelesen (audio), du wählst die richtige Antwort. */
const H = (audio, frage, opt, ok, erkl) => Object.assign(A(frage, opt, ok, erkl), { audio });
/* D: Diktat. Du hörst das Italienische (audio) und tippst es. ok = Schreibweise(n), die gelten. */
const D = (audio, ok, erkl, frage) => Object.assign(L('___', ok || audio, erkl, frage || 'Hör zu und schreibe, was du hörst.', false), { audio, diktat: true });
/* HV: Hörverstehen. zeilen = [['A', 'Satz'], ['B', 'Satz'], …] (Sprecher A oder B, '' = ein Sprecher),
   fragen = [[Frage, [Optionen], Index der richtigen Antwort], …]. */
const HV = (frage, zeilen, fragen, erkl) => ({ t: 'hoeren', frage, zeilen: zeilen.map(([wer, text]) => ({ wer: wer || 'A', text })), fragen: fragen.map(([f, opt, ok]) => ({ frage: f, opt, ok })), erkl,
  audio: zeilen.map(z => z[1]).join(' ') });

/* Hilfen für die Kapiteltexte (HTML-Text) -------------------------------------- */
const E = t => `<span lang="it" class="it">${t}</span>`;
/* Italienisches Wort mit Lautsprecher-Knopf (liest lokal am Gerät vor) */
const V = (t, sprechen) => { const x = `<span lang="it" class="it">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`; return t.length <= 2 ? `<span class="kurz">${x}</span>` : x; };
/* Tabelle. Stehen zwei oder drei gleich aufgebaute Blöcke nebeneinander und wäre das fürs Handy zu breit, gibt es zusätzlich
   eine schmale Fassung, in der die Blöcke untereinander stehen (Umschaltung im CSS: .t-breit / .t-schmal). */
const tab = (kopf, zeilen) => {
  const eine = (k, z, art) => `<div class="tablewrap${art}"><table class="reg${k.length >= 4 ? ' viel' : ''}"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${z.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const n = kopf.length;
  const p = [2, 3].find(p => n >= 2 * p && n % p === 0 && kopf.every((x, i) => i % p !== p - 1 || x === kopf[p - 1]) && (p === 2 || kopf.every((x, i) => x === kopf[i % p])));
  if (!p) return eine(kopf, zeilen, '');
  /* geschätzte Mindestbreite: je Spalte das längste Wort, mindestens der Lautsprecher-Knopf */
  const breite = kopf.reduce((s, x, i) => s + 11 + [x, ...zeilen.map(r => r[i] || '')].reduce((m, c) => {
    const wort = String(c).replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]*>/g, '').split(/\s+/).reduce((a, w) => Math.max(a, w.length), 0);
    return Math.max(m, wort * 8.5, String(c).includes('<button') ? 40 : 0);
  }, 0), 0);
  if (breite <= 290) return eine(kopf, zeilen, '');
  const bloecke = [];
  for (let g = 0; g < n; g += p) bloecke.push({ k: kopf.slice(g, g + p), z: zeilen.map(r => r.slice(g, g + p)).filter(r => r.some(c => c !== '' && c !== undefined)) });
  const gleich = bloecke.every(b => b.k.join('|') === bloecke[0].k.join('|'));
  const schmal = gleich ? eine(bloecke[0].k, bloecke.flatMap(b => b.z), ' t-schmal') : bloecke.map(b => eine(b.k, b.z, ' t-schmal')).join('');
  return eine(kopf, zeilen, ' t-breit') + schmal;
};
const ul = liste => `<ul>${liste.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* Personen für die Verbformen */
const PERSONEN = ['io', 'tu', 'lui / lei / Lei', 'noi', 'voi', 'loro'];
const PERS_KURZ = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'];
const PERS_DE = ['ich', 'du', 'er / sie / Sie', 'wir', 'ihr', 'sie'];
const mitPronomen = (form, i) => PERS_KURZ[i] + ' ' + form;
/* Gültige Eingaben für eine Verbform: mit und ohne Pronomen */
const formAlternativen = (f, i) => i === undefined ? [f] : [f, ...PERSONEN[i].split(' / ').map(p => p + ' ' + f)];
const formSprechen = f => f;

/* ---------- Verben ----------------------------------------------------------------------------------------------------- */
/* formen = io, tu, lui, noi, voi, loro (bei rückbezüglichen Verben mit Reflexivpronomen).
   typ: 'are' | 'ere' | 'ire' | 'isc' regelmäßig, sonst Art der Besonderheit. ab: Kapitel, in dem das Verb vorkommt.
   rest: Satzende für die sechs Beispielsätze (muss zu allen Personen passen). */
const SUBJ = ['Io', 'Tu', 'Lui', 'Noi', 'Voi', 'Loro'];
function vb(inf, de, typ, ab, formen, rest, extra) {
  const v = Object.assign({ inf, de, typ, ab, formen, zeit: 'Presente' }, extra || {});
  v.bsp = v.bspEigen || formen.map((f, i) => SUBJ[i] + ' ' + f + ' ' + rest + '.');
  return v;
}
const VERBEN = [
  vb('essere', 'sein', 'unregelmäßig', 'it1', ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], 'di Vienna'),
  vb('avere', 'haben', 'unregelmäßig', 'it1', ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], 'un gatto'),
  vb('chiamarsi', 'heißen', 'rückbezüglich', 'it1', ['mi chiamo', 'ti chiami', 'si chiama', 'ci chiamiamo', 'vi chiamate', 'si chiamano'], '', { bspEigen: ['Io mi chiamo Sara.', 'Tu ti chiami Paolo.', 'Lui si chiama Marco.', 'Noi ci chiamiamo Rossi.', 'Voi vi chiamate Elena e Sofia.', 'Loro si chiamano Luca e Anna.'] }),
  vb('stare', 'sich befinden (gehen)', 'unregelmäßig', 'it1', ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], 'bene'),
  vb('parlare', 'sprechen', 'are', 'it3', ['parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano'], 'italiano'),
  vb('abitare', 'wohnen', 'are', 'it3', ['abito', 'abiti', 'abita', 'abitiamo', 'abitate', 'abitano'], 'a Graz'),
  vb('amare', 'lieben', 'are', 'it3', ['amo', 'ami', 'ama', 'amiamo', 'amate', 'amano'], 'la musica'),
  vb('suonare', 'ein Instrument spielen', 'are', 'it3', ['suono', 'suoni', 'suona', 'suoniamo', 'suonate', 'suonano'], 'la chitarra'),
  vb('mangiare', 'essen', 'Besonderheit (nur ein i)', 'it3', ['mangio', 'mangi', 'mangia', 'mangiamo', 'mangiate', 'mangiano'], 'una pizza'),
  vb('prendere', 'nehmen', 'ere', 'it3', ['prendo', 'prendi', 'prende', 'prendiamo', 'prendete', 'prendono'], 'un gelato'),
  vb('leggere', 'lesen', 'ere', 'it3', ['leggo', 'leggi', 'legge', 'leggiamo', 'leggete', 'leggono'], 'un libro'),
  vb('scrivere', 'schreiben', 'ere', 'it3', ['scrivo', 'scrivi', 'scrive', 'scriviamo', 'scrivete', 'scrivono'], 'un messaggio'),
  vb('studiare', 'lernen', 'Besonderheit (nur ein i)', 'it4', ['studio', 'studi', 'studia', 'studiamo', 'studiate', 'studiano'], 'matematica'),
  vb('cominciare', 'beginnen', 'Besonderheit (nur ein i)', 'it4', ['comincio', 'cominci', 'comincia', 'cominciamo', 'cominciate', 'cominciano'], 'alle otto'),
  vb('aprire', 'öffnen', 'ire', 'it4', ['apro', 'apri', 'apre', 'apriamo', 'aprite', 'aprono'], 'la finestra'),
  vb('dormire', 'schlafen', 'ire', 'it4', ['dormo', 'dormi', 'dorme', 'dormiamo', 'dormite', 'dormono'], 'bene'),
  vb('finire', 'beenden', 'isc', 'it4', ['finisco', 'finisci', 'finisce', 'finiamo', 'finite', 'finiscono'], 'il compito'),
  vb('preferire', 'lieber mögen', 'isc', 'it4', ['preferisco', 'preferisci', 'preferisce', 'preferiamo', 'preferite', 'preferiscono'], 'il tè'),
  vb('capire', 'verstehen', 'isc', 'it4', ['capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono'], 'la domanda'),
  vb('fare', 'machen', 'unregelmäßig', 'it5', ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], 'sport'),
  vb('andare', 'gehen, fahren', 'unregelmäßig', 'it6', ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], 'al cinema'),
  vb('uscire', 'ausgehen', 'unregelmäßig', 'it6', ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], 'stasera'),
  vb('giocare', 'spielen (Sport, Spiel)', 'Besonderheit (h vor i)', 'it6', ['gioco', 'giochi', 'gioca', 'giochiamo', 'giocate', 'giocano'], 'a calcio'),
  vb('ballare', 'tanzen', 'are', 'it6', ['ballo', 'balli', 'balla', 'balliamo', 'ballate', 'ballano'], 'bene'),
  vb('venire', 'kommen', 'unregelmäßig', 'it6', ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], 'alla festa'),
  vb('svegliarsi', 'aufwachen', 'rückbezüglich', 'it8', ['mi sveglio', 'ti svegli', 'si sveglia', 'ci svegliamo', 'vi svegliate', 'si svegliano'], 'presto'),
  vb('alzarsi', 'aufstehen', 'rückbezüglich', 'it8', ['mi alzo', 'ti alzi', 'si alza', 'ci alziamo', 'vi alzate', 'si alzano'], 'alle sette'),
  vb('lavarsi', 'sich waschen', 'rückbezüglich', 'it8', ['mi lavo', 'ti lavi', 'si lava', 'ci laviamo', 'vi lavate', 'si lavano'], 'in bagno'),
  vb('vestirsi', 'sich anziehen', 'rückbezüglich', 'it8', ['mi vesto', 'ti vesti', 'si veste', 'ci vestiamo', 'vi vestite', 'si vestono'], 'in camera'),
  vb('dovere', 'müssen', 'unregelmäßig', 'it8', ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], 'studiare'),
  vb('potere', 'können, dürfen', 'unregelmäßig', 'it8', ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], 'venire domani'),
  vb('volere', 'wollen', 'unregelmäßig', 'it9', ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], 'un caffè'),
  vb('bere', 'trinken', 'unregelmäßig', 'it9', ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], 'un’aranciata'),
  vb('comprare', 'kaufen', 'are', 'it9', ['compro', 'compri', 'compra', 'compriamo', 'comprate', 'comprano'], 'il pane'),
  vb('partire', 'abfahren, abreisen', 'ire', 'it10', ['parto', 'parti', 'parte', 'partiamo', 'partite', 'partono'], 'domani'),
  vb('visitare', 'besichtigen', 'are', 'it10', ['visito', 'visiti', 'visita', 'visitiamo', 'visitate', 'visitano'], 'il museo')
];

/* Deutsche Entsprechung der Präsensformen (für die Spalte „Deutsch“ in den Verbtabellen) */
const PRON_DE = ['ich', 'du', 'er / sie', 'wir', 'ihr', 'sie'];
const P = s => s.split('|');
const DE_VERB = {
  essere: P('bin|bist|ist|sind|seid|sind'), avere: P('habe|hast|hat|haben|habt|haben'), chiamarsi: P('heiße|heißt|heißt|heißen|heißt|heißen'),
  stare: P('befinde mich|befindest dich|befindet sich|befinden uns|befindet euch|befinden sich'),
  parlare: P('spreche|sprichst|spricht|sprechen|sprecht|sprechen'), abitare: P('wohne|wohnst|wohnt|wohnen|wohnt|wohnen'),
  amare: P('liebe|liebst|liebt|lieben|liebt|lieben'), suonare: P('spiele|spielst|spielt|spielen|spielt|spielen'),
  mangiare: P('esse|isst|isst|essen|esst|essen'), prendere: P('nehme|nimmst|nimmt|nehmen|nehmt|nehmen'),
  leggere: P('lese|liest|liest|lesen|lest|lesen'), scrivere: P('schreibe|schreibst|schreibt|schreiben|schreibt|schreiben'),
  studiare: P('lerne|lernst|lernt|lernen|lernt|lernen'), cominciare: P('beginne|beginnst|beginnt|beginnen|beginnt|beginnen'),
  aprire: P('öffne|öffnest|öffnet|öffnen|öffnet|öffnen'), dormire: P('schlafe|schläfst|schläft|schlafen|schlaft|schlafen'),
  finire: P('beende|beendest|beendet|beenden|beendet|beenden'), preferire: P('mag lieber|magst lieber|mag lieber|mögen lieber|mögt lieber|mögen lieber'),
  capire: P('verstehe|verstehst|versteht|verstehen|versteht|verstehen'), fare: P('mache|machst|macht|machen|macht|machen'),
  andare: P('gehe|gehst|geht|gehen|geht|gehen'), uscire: P('gehe aus|gehst aus|geht aus|gehen aus|geht aus|gehen aus'),
  giocare: P('spiele|spielst|spielt|spielen|spielt|spielen'), ballare: P('tanze|tanzt|tanzt|tanzen|tanzt|tanzen'),
  venire: P('komme|kommst|kommt|kommen|kommt|kommen'),
  svegliarsi: P('wache auf|wachst auf|wacht auf|wachen auf|wacht auf|wachen auf'), alzarsi: P('stehe auf|stehst auf|steht auf|stehen auf|steht auf|stehen auf'),
  lavarsi: P('wasche mich|wäschst dich|wäscht sich|waschen uns|wascht euch|waschen sich'), vestirsi: P('ziehe mich an|ziehst dich an|zieht sich an|ziehen uns an|zieht euch an|ziehen sich an'),
  dovere: P('muss|musst|muss|müssen|müsst|müssen'), potere: P('kann|kannst|kann|können|könnt|können'),
  volere: P('will|willst|will|wollen|wollt|wollen'), bere: P('trinke|trinkst|trinkt|trinken|trinkt|trinken'),
  comprare: P('kaufe|kaufst|kauft|kaufen|kauft|kaufen'), partire: P('fahre ab|fährst ab|fährt ab|fahren ab|fahrt ab|fahren ab'),
  visitare: P('besichtige|besichtigst|besichtigt|besichtigen|besichtigt|besichtigen')
};
/* Liefert sechs deutsche Formen mit Pronomen („ich spreche“) oder null, wenn die Daten fehlen. */
function deutscheFormen(v) {
  const d = DE_VERB[v.inf];
  return d && d.length === 6 ? d.map((f, i) => PRON_DE[i] + ' ' + f) : null;
}
const ZEITEN = ['Presente'];
VERBEN.forEach(v => { v.id = v.inf; });
const VERB_BY = Object.fromEntries(VERBEN.map(v => [v.id, v]));
