/* it7: Zimmer und Möbel: Wo steht was? */
Object.assign(THEMEN.find(t => t.id === 'it7'), {
  inhalt: [
    { h: 'Wohnung, Zimmer, Möbel', html: `
      <p>${V('Abito in un appartamento')} oder ${V('in una casa')}, ${V('in centro')}, ${V('in periferia')} (am Stadtrand) oder ${V('in campagna')} (am Land).</p>
      ${tab(['Le stanze', 'I mobili', 'Le cose'], [
        [V('la cameretta') + ' Kinderzimmer', V('il letto') + ' Bett', V('la lampada') + ' Lampe'],
        [V('la cucina') + ' Küche', V('l’armadio') + ' Kasten', V('lo specchio') + ' Spiegel'],
        [V('il soggiorno') + ' Wohnzimmer', V('la scrivania') + ' Schreibtisch', V('il tappeto') + ' Teppich'],
        [V('il bagno') + ' Bad', V('la sedia') + ' Sessel', V('il computer') + ' Computer'],
        [V('l’ingresso') + ' Vorraum', V('lo scaffale') + ' Regal', V('il quadro') + ' Bild'],
        [V('il balcone') + ' Balkon', V('il divano') + ' Sofa', V('la finestra') + ' Fenster'],
        [V('il giardino') + ' Garten', V('il tavolo') + ' Tisch', V('la porta') + ' Tür']
      ])}` },
    { h: 'Wo ist was? Ortspräpositionen', html: `
      ${tab(['Italienisch', 'Deutsch'], [
        [V('in'), 'in'], [V('su') + ' · ' + V('sopra'), 'auf, über'], [V('sotto'), 'unter'],
        [V('davanti a'), 'vor'], [V('dietro'), 'hinter'], [V('di fronte a'), 'gegenüber'],
        [V('a destra di'), 'rechts von'], [V('a sinistra di'), 'links von'], [V('accanto a'), 'neben'], [V('tra'), 'zwischen']
      ])}
      <p>${V('Il gatto è sotto il letto.')} ${V('La scrivania è accanto alla finestra.')} ${V('Il quadro è sopra il divano.')}</p>` },
    { h: 'Preposizioni articolate: Präposition und Artikel verschmelzen', html: `
      <p>Trifft ${E('a, di, da, in, su')} auf einen bestimmten Artikel, werden die beiden zu einem Wort.</p>
      ${tab(['', 'il', 'lo', 'l’', 'la', 'i', 'gli', 'le'], [
        [E('a'), 'al', 'allo', 'all’', 'alla', 'ai', 'agli', 'alle'], [E('di'), 'del', 'dello', 'dell’', 'della', 'dei', 'degli', 'delle'],
        [E('da'), 'dal', 'dallo', 'dall’', 'dalla', 'dai', 'dagli', 'dalle'], [E('in'), 'nel', 'nello', 'nell’', 'nella', 'nei', 'negli', 'nelle'],
        [E('su'), 'sul', 'sullo', 'sull’', 'sulla', 'sui', 'sugli', 'sulle']
      ])}
      <p>Beispiele: ${V('La lampada è sul tavolo.')} ${V('I libri sono nello scaffale.')} ${V('La porta della camera è bianca.')} ${V('a destra del letto')}. ${E('con')} bleibt meistens getrennt.</p>` },
    { h: 'c’è / ci sono oder è / sono? si trova / si trovano', html: `
      <p>${E('c’è / ci sono')} sagt, <b>dass</b> etwas vorhanden ist (meist mit unbestimmtem Artikel): ${V('Nella mia camera c’è un letto.')}</p>
      <p>${E('è / sono')} sagt, <b>wo</b> ein bestimmtes Ding ist oder wie es ist: ${V('Il letto è vicino alla porta.')}</p>
      <p>Etwas feiner: ${E('si trova / si trovano')} („befindet sich“): ${V('La mia camera si trova al primo piano.')} ${V('I libri si trovano sulla scrivania.')}</p>` },
    { h: 'Eigenschaftswörter: Wiederholung', html: `
      <p>Sie stehen meistens <b>nach</b> dem Nomen und richten sich nach ihm: ${V('un letto comodo')}, ${V('una camera piccola')}, ${V('due sedie rosse')}, ${V('i mobili moderni')}. Nützlich: ${V('grande')}, ${V('piccolo')}, ${V('nuovo')}, ${V('vecchio')}, ${V('comodo')} (bequem), ${V('luminoso')} (hell), ${V('accogliente')} (gemütlich), ${V('in ordine')} (aufgeräumt), ${V('in disordine')} (unordentlich).</p>` }
  ],
  merke: `<p>${E('a + il = al, di + il = del, in + il = nel, su + il = sul')}.</p><p>${E('c’è')} = es gibt, ${E('è')} = ist (wo).</p><p>${E('davanti a, accanto a, di fronte a')} brauchen ${E('a')}.</p>`,
  fehler: `<p>„in il armadio“ ist falsch: ${E('nell’armadio')}.</p><p>„Sul tavolo sono un libro“: ${E('Sul tavolo c’è un libro.')}</p>`,
  eltern: `<p>Lassen Sie die lernende Person ihr Zimmer beschreiben, während Sie mitzeichnen. Stimmt die Zeichnung am Ende? Fragen Sie auch „Dov’è il letto?“.</p>`,
  karten: [
    ['la casa', 'das Haus'], ['l’appartamento', 'die Wohnung'], ['la cameretta', 'das Kinderzimmer'], ['la cucina', 'die Küche'], ['il soggiorno', 'das Wohnzimmer'], ['il bagno', 'das Badezimmer'], ['il balcone', 'der Balkon'], ['il giardino', 'der Garten'],
    ['il letto', 'das Bett'], ['l’armadio', 'der Kasten'], ['la scrivania', 'der Schreibtisch'], ['la sedia', 'der Sessel'], ['lo scaffale', 'das Regal'], ['il divano', 'das Sofa'], ['lo specchio', 'der Spiegel'], ['il tappeto', 'der Teppich'], ['la finestra', 'das Fenster'], ['la porta', 'die Tür'],
    ['sotto', 'unter'], ['sopra', 'über / oberhalb'], ['dietro', 'hinter'], ['davanti a', 'vor'], ['accanto a', 'neben'], ['a destra di', 'rechts von'], ['a sinistra di', 'links von'], ['di fronte a', 'gegenüber'], ['tra', 'zwischen'],
    ['comodo', 'bequem'], ['luminoso', 'hell'], ['accogliente', 'gemütlich'], ['in disordine', 'unordentlich'], ['in centro', 'im Zentrum'], ['in periferia', 'am Stadtrand'], ['la stanza', 'das Zimmer']
  ],
  pool: [
    A('Was bedeutet „in disordine“?', ['unordentlich', 'aufgeräumt', 'bequem', 'im Vorraum'], 0, 'disordine = Unordnung.'),
    L('La lampada è accanto ___ letto.', ['al'], 'accanto a + il = al.'),
    S('Ordne zu einem Satz.', ['Sotto', 'la', 'finestra', 'c’è', 'un', 'divano', 'rosso.'], 'Sotto la finestra c’è un divano rosso.', true),
    D('Lo specchio è dietro la porta.', ['Lo specchio è dietro la porta.'], 'Der Spiegel ist hinter der Tür.'),
    A('a + il = ?', ['al', 'allo', 'alla', 'il a'], 0, 'a + il = al.'),
    A('in + la = ?', ['nella', 'nela', 'inla', 'nel'], 0, 'in + la = nella.'),
    A('di + lo = ?', ['dello', 'del', 'dela', 'dillo'], 0, 'di + lo = dello.'),
    A('su + gli = ?', ['sugli', 'sulli', 'suli', 'sui'], 0, 'su + gli = sugli.'),
    A('„Il libro è ___ zaino.“', ['nello', 'nel', 'nell’', 'in lo'], 0, 'in + lo = nello.'),
    A('„La lampada è ___ scrivania.“', ['sulla', 'sul', 'su la', 'sullo'], 0, 'su + la = sulla.'),
    A('„Nella mia camera ___ due letti.“', ['ci sono', 'c’è', 'sono', 'si trova'], 0, 'Vorhandensein, Mehrzahl.'),
    A('Was heißt „La camera si trova al primo piano“?', ['Das Zimmer ist im ersten Stock.', 'Das Zimmer ist im Erdgeschoß.', 'Ich finde das erste Zimmer.', 'Das erste Zimmer ist oben.'], 0, 'si trova = befindet sich, primo piano = erster Stock.'),
    A('Was ist „lo scaffale“?', ['das Regal', 'der Schreibtisch', 'der Spiegel', 'der Sessel'], 0, 'scaffale = Regal.'),
    A('Was heißt „in periferia“?', ['am Stadtrand', 'im Zentrum', 'auf dem Dach', 'im Erdgeschoß'], 0, 'periferia = Stadtrand.'),
    L('Il gatto dorme ___ (unter) il letto.', ['sotto'], 'sotto = unter.'),
    L('La sedia è davanti ___ scrivania.', ['alla'], 'davanti a + la = alla.'),
    L('La porta ___ bagno è chiusa.', ['del'], 'di + il = del.'),
    L('Il quadro è ___ muro.', ['sul'], 'su + il = sul.'),
    L('Lo specchio è a destra ___ armadio.', ['dell’', "dell'"], 'di + l’ = dell’.'),
    L('I libri sono ___ scaffali.', ['negli'], 'in + gli = negli (lo scaffale).'),
    L('Una camera piccol___.', ['a'], 'weiblich: -a.', 'Ergänze die Endung.'),
    L('Vado ___ cinema.', ['al'], 'a + il.'),
    Z('c’è oder è?', ['c’è (es gibt)', 'è (ist wo / wie)'], [['Nella stanza ___ un tavolo.', 0], ['Il tavolo ___ vicino alla porta.', 1], ['Sul divano ___ un cuscino.', 0], ['La mia camera ___ piccola.', 1], ['In cucina non ___ il balcone.', 0]], 'Vorhandensein: c’è; Ort und Eigenschaft eines bestimmten Dings: è.'),
    Z('Zimmer oder Möbel?', ['stanza', 'mobile'], [['la cucina', 0], ['il letto', 1], ['il soggiorno', 0], ['l’armadio', 1], ['il bagno', 0], ['la scrivania', 1]], 'stanza = Zimmer, mobile = Möbelstück.'),
    Z('Welche Verschmelzung?', ['a', 'di', 'in'], [['al', 0], ['della', 1], ['nel', 2], ['agli', 0], ['dei', 1], ['nelle', 2]], 'al/agli von a, della/dei von di, nel/nelle von in.'),
    K('Klicke alle verschmolzenen Präpositionen an.', '*nel* il *sulla* la *dei* con *allo* per', 'nel, sulla, dei, allo.'),
    K('Klicke alle Ortsangaben an.', '*sotto* comodo *dietro* grande *accanto* nuovo *tra*', 'sotto, dietro, accanto, tra.'),
    S('Ordne zu einem Satz.', ['La', 'scrivania', 'è', 'accanto', 'alla', 'finestra.'], 'La scrivania è accanto alla finestra.', true),
    S('Ordne zu einer Frage.', ['Dove', 'si', 'trova', 'il', 'bagno?'], 'Dove si trova il bagno?', true),
    H('Il mio letto è tra l’armadio e la finestra.', 'Wo steht das Bett?', ['zwischen Kasten und Fenster', 'neben dem Kasten vor dem Fenster', 'unter dem Fenster', 'hinter dem Kasten'], 0, 'tra = zwischen.'),
    H('Abitiamo in un appartamento in periferia.', 'Wo wohnt die Familie?', ['in einer Wohnung am Stadtrand', 'in einem Haus im Zentrum', 'in einem Haus am Land', 'in einer Wohnung im Zentrum'], 0, 'appartamento = Wohnung, periferia = Stadtrand.'),
    H('Sotto la scrivania c’è il cane.', 'Wo ist der Hund?', ['unter dem Schreibtisch', 'auf dem Schreibtisch', 'hinter dem Schreibtisch', 'unter dem Bett'], 0, 'sotto = unter.'),
    D('La mia camera è piccola ma luminosa.', ['La mia camera è piccola ma luminosa.'], 'Mein Zimmer ist klein, aber hell.'),
    D('Il libro è sul tavolo.', ['Il libro è sul tavolo.'], 'Das Buch liegt auf dem Tisch.'),
    HV('Jemand beschreibt sein neues Zimmer.', [['', 'Ciao a tutti! Questa è la mia nuova cameretta. Non è grande, ma è molto accogliente. A sinistra c’è il letto, e accanto al letto c’è la scrivania. Sopra la scrivania ci sono due scaffali con i libri. Di fronte alla porta c’è una finestra.']],
      [['Wie ist das Zimmer?', ['nicht groß, aber gemütlich', 'groß und hell', 'klein und dunkel'], 0], ['Was steht links?', ['das Bett', 'der Kasten', 'der Schreibtisch'], 0], ['Was ist über dem Schreibtisch?', ['zwei Regale', 'ein Spiegel', 'zwei Bilder'], 0]],
      'a sinistra = links, sopra = über, di fronte alla porta = gegenüber der Tür.')
  ]
});
