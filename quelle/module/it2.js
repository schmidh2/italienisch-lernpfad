/* it2: Kleiner Hunger: bestellen und bezahlen */
Object.assign(THEMEN.find(t => t.id === 'it2'), {
  inhalt: [
    { h: 'In der Eisdiele: höflich bestellen', html: `
      <p>Eine ${V('gelateria')} ist der beste Ort, um Italienisch zu üben. Die wichtigste Bestellformel ist ${V('Vorrei')} („ich hätte gern“). Sie klingt viel höflicher als ${V('Voglio')} („ich will“).</p>
      ${tab(['Du hörst / sagst', 'Deutsch'], [
        [V('Buongiorno! Cosa prendi?'), 'Guten Tag! Was nimmst du?'],
        [V('Vorrei un gelato, per favore.'), 'Ich hätte gern ein Eis, bitte.'],
        [V('Un cono o una coppetta?'), 'Stanitzel oder Becher?'],
        [V('Quante palline?'), 'Wie viele Kugeln?'],
        [V('Due palline: fragola e limone.'), 'Zwei Kugeln: Erdbeere und Zitrone.'],
        [V('Qualcos’altro?'), 'Noch etwas?'],
        [V('No, grazie, basta così.'), 'Nein, danke, das reicht.'],
        [V('Quanto costa?'), 'Wie viel kostet das?'],
        [V('Quant’è?'), 'Was macht das?'],
        [V('Ecco a te.'), 'Bitte, da hast du.'],
        [V('Grazie!') + ' ' + V('Prego!'), 'Danke! Gern geschehen!']
      ])}
      <p>Die Sorten heißen ${V('i gusti')}: ${V('cioccolato')}, ${V('vaniglia')}, ${V('fragola')}, ${V('limone')}, ${V('nocciola')} (Haselnuss), ${V('pistacchio')}, ${V('stracciatella')}.</p>` },
    { h: 'Obst, Getränke und Snacks', html: `
      ${tab(['la frutta (Obst)', 'le bevande (Getränke)', 'gli spuntini (Snacks)'], [
        [V('la mela') + ' Apfel', V('l’acqua naturale') + ' stilles Wasser', V('un panino') + ' belegtes Weckerl'],
        [V('la pera') + ' Birne', V('l’acqua frizzante') + ' Sodawasser', V('un tramezzino') + ' Dreiecksandwich'],
        [V('la banana') + ' Banane', V('il succo') + ' Saft', V('un cornetto') + ' Kipferl'],
        [V('l’arancia') + ' Orange', V('l’aranciata') + ' Orangenlimonade', V('una pizzetta') + ' kleine Pizza'],
        [V('la pesca') + ' Pfirsich', V('il tè freddo') + ' Eistee', V('le patatine') + ' Chips, Pommes'],
        [V('l’anguria') + ' Wassermelone', V('la limonata') + ' Zitronenlimonade', V('un biscotto') + ' Keks'],
        [V('l’uva') + ' Weintrauben', V('il caffè') + ' Kaffee (Espresso)', V('una brioche') + ' Brioche']
      ])}` },
    { h: 'Eine Pizza nach deinem Geschmack', html: `
      <p>Pizza bestellen: ${V('Per me una margherita, per favore.')} Beliebt sind ${V('la pizza al prosciutto')} (Schinken), ${V('ai funghi')} (Pilze), ${V('al salame')}, ${V('alle verdure')} (Gemüse), ${V('ai quattro formaggi')} (vier Käsesorten). ${V('Senza cipolla, per favore.')} heißt „ohne Zwiebel, bitte“.</p>` },
    { h: 'Die Zahlen von 21 bis 100', html: `
      <p>Die Zehner musst du lernen, der Rest setzt sich einfach zusammen.</p>
      ${tab(['Zehner', 'Italienisch', 'dazwischen', 'Italienisch'], [
        ['30', V('trenta'), '21', V('ventuno')], ['40', V('quaranta'), '23', V('ventitré')], ['50', V('cinquanta'), '28', V('ventotto')],
        ['60', V('sessanta'), '33', V('trentatré')], ['70', V('settanta'), '45', V('quarantacinque')], ['80', V('ottanta'), '67', V('sessantasette')],
        ['90', V('novanta'), '81', V('ottantuno')], ['100', V('cento'), '99', V('novantanove')]
      ])}
      <p>Zwei Regeln: Vor ${E('uno')} und ${E('otto')} fällt der letzte Vokal des Zehners weg (${E('venti + uno → ventuno')}, ${E('trenta + otto → trentotto')}). Endet die Zahl auf <b>tre</b>, bekommt sie einen Akzent: ${E('ventitré')}, ${E('trentatré')}.</p>
      <p>Preise: ${V('Costa due euro e cinquanta.')} (Es kostet 2,50 Euro.) Das Wort ${E('euro')} hat keine eigene Mehrzahl.</p>` },
    { h: 'Der unbestimmte Artikel: un, uno, una, un’', html: `
      <p>Jedes italienische Nomen ist männlich oder weiblich. Meistens erkennst du das an der Endung: <b>-o</b> ist männlich, <b>-a</b> weiblich, <b>-e</b> kann beides sein (das lernst du mit dem Wort mit).</p>
      ${tab(['Artikel', 'wann?', 'Beispiele'], [
        [E('un'), 'männlich, vor fast allen Wörtern', V('un gelato') + ' ' + V('un amico')],
        [E('uno'), 'männlich, vor s + Konsonant, z, gn, ps, y', V('uno spuntino') + ' ' + V('uno zaino')],
        [E('una'), 'weiblich, vor Konsonant', V('una mela') + ' ' + V('una pizza')],
        [E('un’'), 'weiblich, vor Vokal (mit Apostroph)', V('un’arancia') + ' ' + V('un’aranciata')]
      ])}` },
    { h: 'Einzahl und Mehrzahl', html: `
      <p>Die Mehrzahl zeigt man im Italienischen am Ende des Wortes, ein s gibt es nicht.</p>
      ${tab(['Einzahl', 'Mehrzahl', 'Beispiel'], [
        ['-o (männlich)', '-i', V('un gelato, due gelati')],
        ['-a (weiblich)', '-e', V('una mela, due mele')],
        ['-e (männlich oder weiblich)', '-i', V('un limone, due limoni')],
        ['Akzent am Ende', 'bleibt gleich', V('un caffè, due caffè')],
        ['Fremdwort auf Konsonant', 'bleibt gleich', V('un bar, due bar')]
      ])}
      <p class="small">Besonderheiten beim Schreiben: ${V('una pesca, due pesche')} (das h hält den harten Laut), ${V('un’arancia, due arance')}, ${V('un amico, due amici')}, ${V('un’amica, due amiche')}.</p>` }
  ],
  merke: `<p>${E('Vorrei … per favore.')} ist deine Bestellformel.</p><p>${E('-o → -i, -a → -e, -e → -i')}.</p><p>${E('uno')} vor z und s + Konsonant, ${E('un’')} nur vor weiblichen Wörtern mit Vokal.</p>`,
  fehler: `<p>Kein Mehrzahl-s: nicht „due gelatos“, sondern ${E('due gelati')}.</p><p>${E('un amico')} ohne Apostroph (männlich), ${E('un’amica')} mit Apostroph (weiblich).</p><p>Ein ${E('latte')} in Italien ist einfach ein Glas Milch. Milchkaffee heißt ${E('caffellatte')}.</p>`,
  eltern: `<p>Spielen Sie Eisdiele: Sie sind die Verkäuferin oder der Verkäufer und fragen „Cosa prendi?“, die lernende Person bestellt mit „Vorrei …, per favore“ und bezahlt. Nennen Sie Preise, die aufgeschrieben werden müssen.</p>`,
  karten: [
    ['la gelateria', 'die Eisdiele'], ['il gelato', 'das Eis'], ['il cono', 'das Stanitzel / die Eistüte'], ['la coppetta', 'der Eisbecher'], ['la pallina', 'die Kugel'], ['il gusto', 'die Sorte / der Geschmack'],
    ['la fragola', 'die Erdbeere'], ['il limone', 'die Zitrone'], ['il cioccolato', 'die Schokolade'], ['la nocciola', 'die Haselnuss'], ['la mela', 'der Apfel'], ['la pera', 'die Birne'], ['l’arancia', 'die Orange'], ['la pesca', 'der Pfirsich'], ['l’anguria', 'die Wassermelone'],
    ['l’acqua frizzante', 'das Sodawasser'], ['l’acqua naturale', 'das stille Wasser'], ['il succo', 'der Saft'], ['il panino', 'das belegte Brötchen / das Weckerl'], ['il cornetto', 'das Kipferl'],
    ['il prosciutto', 'der Schinken'], ['i funghi', 'die Pilze'], ['il formaggio', 'der Käse'], ['senza', 'ohne'],
    ['Vorrei un gelato.', 'Ich hätte gern ein Eis.'], ['Quanto costa?', 'Wie viel kostet das?'], ['Quant’è?', 'Was macht das?'], ['Qualcos’altro?', 'Noch etwas?'], ['Basta così.', 'Das reicht.'], ['Ecco!', 'Bitte sehr, da!'],
    ['trenta', 'dreißig'], ['quaranta', 'vierzig'], ['cinquanta', 'fünfzig'], ['sessanta', 'sechzig'], ['settanta', 'siebzig'], ['ottanta', 'achtzig'], ['novanta', 'neunzig'], ['cento', 'hundert'], ['ventitré', 'dreiundzwanzig']
  ],
  pool: [
    A('Du willst keine Zwiebel auf der Pizza. Was sagst du?', ['Senza cipolla, per favore.', 'Con cipolla, per favore.', 'La cipolla è mia.', 'Una cipolla, grazie.'], 0, 'senza = ohne.'),
    D('Per me una pizza ai funghi.', ['Per me una pizza ai funghi.'], 'Für mich eine Pizza mit Pilzen.'),
    A('Wie bestellst du höflich?', ['Vorrei un cornetto, per favore.', 'Voglio un cornetto, subito!', 'Cornetto, subito.', 'Ho un cornetto.'], 0, 'vorrei = ich hätte gern.'),
    A('Was fragt die Verkäuferin mit „Qualcos’altro?“', ['Noch etwas?', 'Wie viel?', 'Welche Sorte?', 'Wer ist als Nächstes dran?'], 0, 'qualcos’altro = noch etwas anderes.'),
    A('Du willst bezahlen. Was fragst du?', ['Quant’è?', 'Che ora è?', 'Chi è?', 'Com’è?'], 0, 'Quant’è? = Was macht das?'),
    A('Welcher Artikel passt zu „zaino“?', ['uno', 'un', 'una', 'un’'], 0, 'Vor z steht uno.'),
    A('Welcher Artikel passt zu „aranciata“?', ['un’', 'un', 'uno', 'una'], 0, 'weiblich vor Vokal: un’aranciata.'),
    A('Welcher Artikel passt zu „spuntino“?', ['uno', 'un', 'una', 'un’'], 0, 'Vor s + Konsonant steht uno.'),
    A('Was ist die Mehrzahl von „la mela“?', ['le mele', 'le melas', 'i meli', 'la mele'], 0, '-a wird -e.'),
    A('Was ist die Mehrzahl von „il caffè“?', ['i caffè', 'i caffi', 'i caffès', 'le caffè'], 0, 'Wörter mit Akzent am Ende bleiben gleich.'),
    A('Was ist die Mehrzahl von „la pesca“?', ['le pesche', 'le pesce', 'le pesci', 'i peschi'], 0, 'pesche mit h. „pesce“ wäre der Fisch!'),
    A('Welche Zahl ist „sessantasette“?', ['67', '76', '17', '66'], 0, 'sessanta = 60, sette = 7.'),
    A('Wie heißt 38?', ['trentotto', 'trentaotto', 'trenta e otto', 'tredici otto'], 0, 'Vor otto fällt das a weg.'),
    A('Du magst Haselnuss. Welche Sorte bestellst du?', ['nocciola', 'nocciolo', 'fragola', 'limone'], 0, 'nocciola = Haselnuss.'),
    L('___ un panino, per favore.', ['Vorrei'], 'Vorrei = ich hätte gern (zwei r).'),
    L('Due gelat___, per favore.', ['i'], '-o wird -i.', 'Ergänze die Endung der Mehrzahl.'),
    L('Tre banan___.', ['e'], '-a wird -e.', 'Ergänze die Endung der Mehrzahl.'),
    L('Quattro limon___.', ['i'], '-e wird -i.', 'Ergänze die Endung der Mehrzahl.'),
    L('Vorrei ___ arancia.', ['un’', 'un\''], 'weiblich vor Vokal: un’.', 'Ergänze den unbestimmten Artikel.'),
    L('cinquanta + cinque = ___', ['cinquantacinque'], '55.', 'Schreib die Zahl als ein Wort.'),
    L('venti + uno = ___', ['ventuno'], 'Das i fällt weg.', 'Schreib die Zahl als ein Wort.'),
    Z('un, uno oder una?', ['un', 'uno', 'una'], [['gelato', 0], ['mela', 2], ['zaino', 1], ['panino', 0], ['studente', 1], ['pera', 2]], 'uno vor z und s + Konsonant.'),
    Z('Obst oder Getränk?', ['frutta', 'bevanda'], [['la pera', 0], ['il succo', 1], ['l’uva', 0], ['l’aranciata', 1], ['l’anguria', 0], ['il tè freddo', 1]], 'frutta = Obst, bevanda = Getränk.'),
    K('Klicke alle Wörter in der Mehrzahl an.', '*gelati* mela *pizze* succo *limoni* *mele* panino', 'gelati, pizze, limoni, mele stehen in der Mehrzahl.'),
    K('Klicke alle Eissorten an.', '*fragola* cornetto *limone* *pistacchio* panino *stracciatella*', 'fragola, limone, pistacchio und stracciatella sind gusti.'),
    S('Ordne zu einer Bestellung.', ['Vorrei', 'un', 'cono', 'con', 'due', 'palline.'], 'Vorrei un cono con due palline.', true),
    S('Ordne das Gespräch in der Eisdiele.', ['Buongiorno! Cosa prendi?', 'Vorrei un gelato alla fragola.', 'Qualcos’altro?', 'No, grazie. Quant’è?', 'Sono due euro.'], 'Begrüßen, bestellen, nachfragen, bezahlen.', false),
    H('Sono tre euro e cinquanta.', 'Wie viel musst du zahlen?', ['3,50 Euro', '3,15 Euro', '13,50 Euro', '5,30 Euro'], 0, 'tre euro e cinquanta = 3,50.'),
    H('Vorrei una coppetta con limone e nocciola.', 'Was wird bestellt?', ['ein Becher mit Zitrone und Haselnuss', 'eine Tüte mit Zitrone und Haselnuss', 'ein Becher mit Zitrone und Schokolade', 'zwei Becher Zitrone'], 0, 'coppetta = Becher, nocciola = Haselnuss.'),
    H('Costa settantasei euro.', 'Welcher Preis ist das?', ['76', '67', '66', '77'], 0, 'settanta = 70, sei = 6.'),
    D('Vorrei un succo, per favore.', ['Vorrei un succo, per favore.'], 'Ich hätte gern einen Saft, bitte.'),
    D('Quanto costa il panino?', ['Quanto costa il panino?'], 'Wie viel kostet das Weckerl?'),
    D('Un’acqua frizzante, grazie.', ['Un’acqua frizzante, grazie.'], 'Ein Sodawasser, danke.'),
    HV('Du hörst eine Bestellung an der Bar.', [['A', 'Buongiorno! Cosa prendete?'], ['B', 'Per me un tè freddo, per favore.'], ['A', 'E per te?'], ['B', 'Io vorrei un’acqua naturale e un tramezzino.'], ['A', 'Ecco. Sono sette euro e venti.']],
      [['Was bestellt die erste Person?', ['einen Eistee', 'einen heißen Tee', 'einen Saft'], 0], ['Was wird zum Wasser dazubestellt?', ['ein Sandwich', 'ein Kipferl', 'ein Eis'], 0], ['Wie viel kostet alles?', ['7,20 Euro', '7,12 Euro', '6,20 Euro'], 0]],
      'tè freddo = Eistee, tramezzino = Dreiecksandwich, sette euro e venti = 7,20 Euro.')
  ]
});
