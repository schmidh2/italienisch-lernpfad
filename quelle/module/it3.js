/* it3: Verben starten: Geburtstag, Monate, Musik */
Object.assign(THEMEN.find(t => t.id === 'it3'), {
  inhalt: [
    { h: 'Monate, Jahreszeiten und Geburtstag', html: `
      ${tab(['I mesi', '', '', ''], [
        [V('gennaio'), V('febbraio'), V('marzo'), V('aprile')],
        [V('maggio'), V('giugno'), V('luglio'), V('agosto')],
        [V('settembre'), V('ottobre'), V('novembre'), V('dicembre')]
      ])}
      <p>Monate schreibt man <b>klein</b>. Die vier Jahreszeiten (${V('le stagioni')}): ${V('la primavera')}, ${V('l’estate')}, ${V('l’autunno')}, ${V('l’inverno')}.</p>
      <p>${V('Quando è il tuo compleanno?')} ${V('Il mio compleanno è il tre maggio.')} Vor dem Datum steht <b>il</b>. Nur beim Ersten sagt man ${V('il primo maggio')}.</p>
      <p>Für das Datum brauchst du die Zahlen bis 31: ${V('ventuno')} (21), ${V('ventidue')} (22), ${V('trenta')} (30), ${V('trentuno')} (31).</p>
      <p>Glückwünsche: ${V('Buon compleanno!')} ${V('Tanti auguri!')} ${V('Congratulazioni!')} ${V('Buona festa!')} Die Antwort: ${V('Grazie mille!')}</p>` },
    { h: 'Instrumente', html: `
      <p>Instrumente stehen mit ${E('suonare')}: ${V('Suono la chitarra.')} (Ich spiele Gitarre.) Dazu: ${V('il pianoforte')}, ${V('il violino')}, ${V('il flauto')}, ${V('la batteria')} (Schlagzeug), ${V('la tromba')}, ${V('il basso')}.</p>
      ` },
    { h: 'Der bestimmte Artikel', html: `
      ${tab(['', 'vor Konsonant', 'vor s + Konsonant, z, gn, ps', 'vor Vokal'], [
        ['männlich Einzahl', V('il gelato'), V('lo zaino'), V('l’amico')],
        ['männlich Mehrzahl', V('i gelati'), V('gli zaini'), V('gli amici')],
        ['weiblich Einzahl', V('la festa'), V('la studentessa'), V('l’amica')],
        ['weiblich Mehrzahl', V('le feste'), V('le studentesse'), V('le amiche')]
      ])}
      <p>In der Mehrzahl ändert sich auch das Ende des Wortes: -o wird zu -i, -a zu -e, -e zu -i.</p>
      <p>Die weibliche Mehrzahl ist immer ${E('le')}, auch vor Vokal. Bei männlichen Wörtern vor Vokal wird aus ${E('l’')} in der Mehrzahl ${E('gli')}.</p>` },
    { h: 'essere und avere', html: `
      ${tab(['', 'essere (sein)', 'avere (haben)'], [
        ['io', V('sono'), V('ho')], ['tu', V('sei'), V('hai')], ['lui / lei', V('è'), V('ha')],
        ['noi', V('siamo'), V('abbiamo')], ['voi', V('siete'), V('avete')], ['loro', V('sono'), V('hanno')]
      ])}
      <p>Das <b>h</b> in ${E('ho, hai, ha, hanno')} ist stumm, es unterscheidet die Wörter nur beim Schreiben. Mit ${E('avere')} sagst du auch: ${V('Ho fame.')} (Hunger), ${V('Ho sete.')} (Durst), ${V('Ho caldo.')}, ${V('Ho freddo.')}, ${V('Ho sonno.')} (müde).</p>` },
    { h: 'Verben auf -are und -ere', html: `
      <p>Bei regelmäßigen Verben bleibt der Stamm gleich, die Endung zeigt die Person. Darum lässt man ${E('io, tu …')} meistens weg: ${V('Abito a Vienna.')}</p>
      ${tab(['', 'parlare', 'prendere'], [
        ['io', V('parlo'), V('prendo')], ['tu', V('parli'), V('prendi')], ['lui / lei', V('parla'), V('prende')],
        ['noi', V('parliamo'), V('prendiamo')], ['voi', V('parlate'), V('prendete')], ['loro', V('parlano'), V('prendono')]
      ])}
      <p>Genauso gehen ${V('abitare')} (wohnen), ${V('amare')} (lieben), ${V('suonare')} (ein Instrument spielen), ${V('cantare')} (singen), ${V('ballare')} (tanzen). Bei ${E('mangiare')} steht nur ein i: ${V('tu mangi, noi mangiamo')}. Betonung bei loro: ${V('parlano')} hat den Ton vorne.</p>` },
    { h: 'Fragen stellen', html: `
      <p>Eine Ja-Nein-Frage hat dieselben Wörter wie ein Aussagesatz, nur die Stimme geht am Ende hinauf: ${V('Suoni la chitarra?')}</p>
      ${tab(['Fragewort', 'Beispiel'], [
        [V('chi') + ' wer', V('Chi è?')], [V('che cosa') + ' was', V('Che cosa prendi?')], [V('dove') + ' wo', V('Dove abiti?')],
        [V('quando') + ' wann', V('Quando è la festa?')], [V('come') + ' wie', V('Come stai?')], [V('perché') + ' warum / weil', V('Perché studi italiano?')],
        [V('quanto') + ' wie viel', V('Quanto costa?')], [V('quale / qual è') + ' welche(r)', V('Qual è il tuo mese preferito?')]
      ])}` },
    { h: 'Mi piace, mi piacciono und die Verneinung', html: `
      <p>Bei ${E('piacere')} ist das, was gefällt, das Subjekt. Ist es <b>eines</b> (oder eine Tätigkeit), heißt es ${E('piace')}, sind es <b>mehrere</b>, heißt es ${E('piacciono')}.</p>
      ${tab(['Einzahl / Verb', 'Mehrzahl'], [
        [V('Mi piace la pizza.'), V('Mi piacciono le feste.')],
        [V('Ti piace ballare?'), V('Ti piacciono le sorprese?')]
      ])}
      <p><b>no</b> heißt „nein“, <b>non</b> verneint das Verb und steht direkt davor (auch vor ${E('mi, ti')}): ${V('No, non suono il violino.')} ${V('Non mi piace il violino.')}</p>` }
  ],
  merke: `<p>${E('il, lo, l’, i, gli')} männlich, ${E('la, l’, le')} weiblich.</p><p>Endungen: ${E('-o, -i, -a/-e, -iamo, -ate/-ete, -ano/-ono')}.</p><p>${E('piace')} + Einzahl oder Infinitiv, ${E('piacciono')} + Mehrzahl.</p>`,
  fehler: `<p>„Mi piace le pizze“ ist falsch: ${E('Mi piacciono le pizze.')}</p><p>„Io non ho fame no“ braucht kein zweites no: ${E('Non ho fame.')}</p><p>${E('anni')} (Jahre) mit zwei n! Mit einem n wird es etwas sehr Peinliches.</p>`,
  eltern: `<p>Fragen Sie die Verbformen quer ab („noi, parlare?“) und lassen Sie bei Nomen immer den Artikel mitsagen. Ein gutes Gespräch: „Quando è il tuo compleanno? Che cosa ti piace?“</p>`,
  karten: [
    ['il compleanno', 'der Geburtstag'], ['la festa', 'das Fest / die Party'], ['Buon compleanno!', 'Alles Gute zum Geburtstag!'], ['Tanti auguri!', 'Herzlichen Glückwunsch!'], ['il regalo', 'das Geschenk'], ['la torta', 'die Torte'],
    ['gennaio', 'Jänner'], ['febbraio', 'Februar'], ['giugno', 'Juni'], ['luglio', 'Juli'], ['agosto', 'August'], ['la primavera', 'der Frühling'], ['l’estate', 'der Sommer'], ['l’autunno', 'der Herbst'], ['l’inverno', 'der Winter'],
    ['la chitarra', 'die Gitarre'], ['il pianoforte', 'das Klavier'], ['il violino', 'die Geige'], ['la batteria', 'das Schlagzeug'], ['suonare', 'ein Instrument spielen'], ['cantare', 'singen'], ['ballare', 'tanzen'], ['abitare', 'wohnen'], ['amare', 'lieben'],
    ['il mese', 'der Monat'], ['la canzone', 'das Lied'], ['Ho fame.', 'Ich habe Hunger.'], ['Ho sete.', 'Ich habe Durst.'], ['chi', 'wer'], ['dove', 'wo'], ['quando', 'wann'], ['perché', 'warum / weil']
  ],
  pool: [
    A('Welcher Artikel gehört zu „studenti“?', ['gli', 'i', 'le', 'lo'], 0, 's + Konsonant, männlich Mehrzahl: gli studenti.'),
    A('Welcher Artikel gehört zu „estate“?', ['l’ (weiblich)', 'il', 'lo (männlich)', 'le'], 0, 'l’estate ist weiblich.'),
    A('Welcher Monat kommt nach „giugno“?', ['luglio', 'maggio', 'agosto', 'gennaio'], 0, 'giugno (Juni), luglio (Juli).'),
    A('Wie sagst du „am 1. Mai“?', ['il primo maggio', 'il uno maggio', 'nel primo maggio', 'il maggio uno'], 0, 'Beim Ersten steht primo.'),
    A('Welche Form passt? „Noi ___ a Graz.“', ['abitiamo', 'abitate', 'abitano', 'abito'], 0, 'noi: -iamo.'),
    A('Welche Form passt? „Loro ___ un gelato.“', ['prendono', 'prendano', 'prendete', 'prende'], 0, 'loro bei -ere: -ono.'),
    A('„Ti ___ i regali?“', ['piacciono', 'piace', 'piaci', 'piacete'], 0, 'i regali = Mehrzahl.'),
    A('„Mi ___ suonare la chitarra.“', ['piace', 'piacciono', 'piaccio', 'piacciamo'], 0, 'Vor einem Infinitiv steht piace.'),
    A('Wie verneinst du „Suono il violino“?', ['Non suono il violino.', 'No suono il violino.', 'Suono non il violino.', 'Suono il violino non.'], 0, 'non steht vor dem Verb.'),
    A('Welches Fragewort passt? „___ abiti?“ – „A Linz.“', ['Dove', 'Quando', 'Chi', 'Quanto'], 0, 'dove = wo.'),
    A('Was bedeutet „Ho sonno“?', ['Ich bin müde.', 'Ich habe Sonne.', 'Ich bin allein.', 'Ich habe Durst.'], 0, 'avere sonno = schläfrig sein.'),
    L('___ amici di Sara sono simpatici.', ['Gli'], 'Männlich Mehrzahl vor Vokal: gli.', 'Ergänze den Artikel.'),
    L('___ zaino è nuovo.', ['Lo'], 'Vor z steht lo.', 'Ergänze den Artikel.'),
    L('___ feste di Paolo sono belle.', ['Le'], 'Weiblich Mehrzahl: le.', 'Ergänze den Artikel.'),
    L('Voi ___ (essere) pronti?', ['siete'], 'voi siete.'),
    L('I miei amici ___ (avere) quindici anni.', ['hanno'], 'loro hanno.'),
    L('Tu ___ (suonare) la batteria?', ['suoni'], 'tu: -i.'),
    L('Io ___ (mangiare) una pizza.', ['mangio'], 'io: -o.'),
    L('Noi ___ (prendere) il regalo.', ['prendiamo'], 'noi: -iamo.'),
    Z('il, lo oder la?', ['il', 'lo', 'la'], [['regalo', 0], ['torta', 2], ['spuntino', 1], ['compleanno', 0], ['chitarra', 2], ['zaino', 1]], 'lo vor s + Konsonant und z.'),
    Z('piace oder piacciono?', ['mi piace', 'mi piacciono'], [['la festa', 0], ['le canzoni', 1], ['ballare', 0], ['i regali', 1], ['il violino', 0], ['le torte', 1]], 'Mehrzahl-Nomen: piacciono.'),
    Z('Welche Jahreszeit (in Österreich)?', ['primavera', 'estate', 'inverno'], [['gennaio', 2], ['aprile', 0], ['luglio', 1], ['febbraio', 2], ['agosto', 1], ['maggio', 0]], 'primavera: April, Mai; estate: Juli, August; inverno: Jänner, Februar.'),
    K('Klicke alle Verbformen für „noi“ an.', '*cantiamo* ballate *siamo* parlano *prendiamo* abito', 'noi-Formen enden auf -iamo.'),
    K('Klicke alle Instrumente an.', '*violino* torta *chitarra* festa *pianoforte* regalo', 'violino, chitarra, pianoforte.'),
    S('Ordne zu einem Satz.', ['Il', 'mio', 'compleanno', 'è', 'il', 'due', 'marzo.'], 'Il mio compleanno è il due marzo.', true),
    S('Ordne die Monate.', ['marzo', 'maggio', 'luglio', 'settembre', 'novembre'], 'März, Mai, Juli, September, November.'),
    H('Il mio compleanno è il sette ottobre.', 'Wann ist der Geburtstag?', ['am 7. Oktober', 'am 17. Oktober', 'am 7. August', 'am 6. Oktober'], 0, 'sette ottobre.'),
    H('Non mi piacciono le sorprese.', 'Was mag die Person nicht?', ['Überraschungen', 'Geschenke', 'Torten', 'Feste'], 0, 'le sorprese = Überraschungen.'),
    H('Marco suona il pianoforte e la sua amica canta.', 'Was macht die Freundin?', ['Sie singt.', 'Sie spielt Klavier.', 'Sie tanzt.', 'Sie spielt Gitarre.'], 0, 'canta = sie singt.'),
    D('Buon compleanno!', ['Buon compleanno!'], 'Alles Gute zum Geburtstag!'),
    D('Abbiamo fame e sete.', ['Abbiamo fame e sete.'], 'Wir haben Hunger und Durst. abbiamo mit zwei b.'),
    D('La festa è il primo giugno.', ['La festa è il primo giugno.'], 'Das Fest ist am 1. Juni.'),
    HV('Eine Schulband sucht jemanden.', [['A', 'Ciao! Suoni uno strumento?'], ['B', 'Sì, suono il basso. E canto anche.'], ['A', 'Perfetto! Il ventuno marzo suoniamo alla festa di primavera.'], ['B', 'Che bello! E chi suona la batteria?'], ['A', 'Nina. Ha quindici anni ed è molto brava.']],
      [['Welches Instrument spielt die zweite Person?', ['Bass', 'Schlagzeug', 'Klavier'], 0], ['Wann spielt die Band?', ['am 21. März', 'am 20. März', 'am 21. Mai'], 0], ['Wer spielt Schlagzeug?', ['Nina', 'die zweite Person', 'niemand'], 0]],
      'il ventuno marzo = am 21. März, la batteria = das Schlagzeug.')
  ]
});
