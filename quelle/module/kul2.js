/* kul2: Italien auf der Karte und im Kalender */
Object.assign(THEMEN.find(t => t.id === 'kul2'), {
  inhalt: [
    { h: 'Ein Blick auf die Landkarte', html: `
      <p>Italien hat 20 Regionen. Im Norden stehen ${V('le Alpi')} (Alpen), durch das ganze Land zieht sich ein zweites Gebirge, ${V('gli Appennini')}. Der längste Fluss ist ${V('il Po')}, der größte See ${V('il Lago di Garda')}. Die zwei großen Inseln heißen ${V('la Sicilia')} und ${V('la Sardegna')}. Auf Sizilien raucht ein Vulkan: ${V('l’Etna')}.</p>
      ${tab(['Himmelsrichtung', 'Italienisch', 'Städte'], [
        ['Norden', V('nel nord'), V('Milano') + ', ' + V('Torino') + ', ' + V('Venezia')], ['Mitte', V('nel centro'), V('Firenze') + ' (Florenz), ' + V('Roma')],
        ['Süden', V('nel sud'), V('Napoli') + ', ' + V('Bari')], ['Inseln', V('sulle isole'), V('Palermo') + ', ' + V('Cagliari')]
      ])}
      <p>Italien grenzt an vier größere Nachbarländer: ${V('la Francia, la Svizzera, l’Austria e la Slovenia')}. Die Hauptstadt ist ${V('Roma')}.</p>` },
    { h: 'Woher kommst du? Länder und Nationalitäten', html: `
      <p>Auf Reisen wirst du oft gefragt: ${V('Di dove sei?')} Antwort mit ${E('di')} und der Stadt: ${V('Sono di Linz.')} Oder mit der Nationalität, die sich wie ein Eigenschaftswort verhält:</p>
      ${tab(['Land', 'm', 'w'], [
        [V('l’Austria'), V('austriaco'), V('austriaca')], [V('l’Italia'), V('italiano'), V('italiana')], [V('la Slovenia'), V('sloveno'), V('slovena')],
        [V('la Svizzera'), V('svizzero'), V('svizzera')], [V('la Francia'), V('francese'), V('francese')], [V('la Turchia'), V('turco'), V('turca')], [V('la Germania'), V('tedesco'), V('tedesca')]
      ])}
      <p>Nationalitäten schreibt man klein.</p>` },
    { h: 'Durch das Jahr: Feste und Feiertage', html: `
      ${tab(['Wann?', 'Fest', 'Was passiert?'], [
        ['1. Jänner', V('Capodanno'), 'Neujahr, Feuerwerk um Mitternacht'], ['6. Jänner', V('l’Epifania'), 'Kinder bekommen Süßes von der ' + E('Befana') + ', einer freundlichen Hexe aus dem Volksglauben'],
        ['Februar oder März', V('il Carnevale'), 'Masken und Umzüge, besonders bekannt in Venedig'], ['Frühling', V('la Pasqua'), 'Ostern'],
        ['2. Juni', V('la Festa della Repubblica'), 'Nationalfeiertag'], ['15. August', V('Ferragosto'), 'Hochsommer, viele Geschäfte haben zu'], ['25. Dezember', V('il Natale'), 'Weihnachten']
      ])}
      <p>Wünsche: ${V('Buon anno!')} ${V('Buona Pasqua!')} ${V('Buon Natale!')} ${V('Buone feste!')}</p>` },
    { h: 'Meer oder Berge? Sag deine Meinung', html: `
      <p>Am Strand: ${V('la sabbia')} (Sand), ${V('l’ombrellone')} (Sonnenschirm), ${V('il lettino')} (Liege), ${V('l’asciugamano')} (Handtuch), ${V('fare il bagno')} (baden), ${V('prendere il sole')} (sonnenbaden). In den Bergen: ${V('il sentiero')} (Weg), ${V('il rifugio')} (Schutzhütte), ${V('lo zaino')} (Rucksack), ${V('fare una gita')} (einen Ausflug machen).</p>
      <p>Mit diesen Bausteinen vergleichst du und begründest:</p>
      ${tab(['Italienisch', 'Deutsch'], [
        [V('Secondo me il mare è più bello.'), 'Meiner Meinung nach ist das Meer schöner.'], [V('Preferisco la montagna perché è tranquilla.'), 'Ich mag die Berge lieber, weil es dort ruhig ist.'],
        [V('Dipende.'), 'Es kommt darauf an.'], [V('Hai ragione.'), 'Du hast recht.'], [V('Non sono d’accordo.'), 'Ich bin nicht einverstanden.']
      ])}` }
  ],
  merke: `<p>${E('Di dove sei? Sono di …')} oder ${E('Sono austriaco / austriaca.')}</p><p>${E('Secondo me …')} macht eine Meinung als Meinung sichtbar.</p><p>${E('nel nord, nel centro, nel sud')}.</p>`,
  fehler: `<p>„Sono da Vienna“ passt nicht zur Frage nach der Herkunft: ${E('Sono di Vienna.')}</p><p>${E('il mare')} ist männlich: ${E('al mare')}, nicht „alla mare“.</p>`,
  eltern: `<p>Legen Sie eine Italienkarte dazu und fragen Sie: „Dov’è Torino?“ – „Nel nord.“ Danach diskutieren Sie: Meer oder Berge? Jede Meinung beginnt mit „Secondo me …“.</p>`,
  karten: [
    ['il nord', 'der Norden'], ['il centro', 'die Mitte / das Zentrum'], ['il sud', 'der Süden'], ['l’isola', 'die Insel'], ['il fiume', 'der Fluss'], ['il vulcano', 'der Vulkan'], ['la capitale', 'die Hauptstadt'],
    ['Roma', 'Rom'], ['Firenze', 'Florenz'], ['Venezia', 'Venedig'], ['Napoli', 'Neapel'], ['Milano', 'Mailand'], ['Torino', 'Turin'],
    ['Di dove sei?', 'Woher bist du?'], ['Sono di Vienna.', 'Ich bin aus Wien.'], ['austriaco', 'österreichisch'], ['italiano', 'italienisch'], ['tedesco', 'deutsch'], ['francese', 'französisch'], ['svizzero', 'schweizerisch'],
    ['Buon anno!', 'Gutes neues Jahr!'], ['Buon Natale!', 'Frohe Weihnachten!'], ['Buona Pasqua!', 'Frohe Ostern!'], ['il Carnevale', 'der Fasching'], ['Ferragosto', 'Mariä Himmelfahrt (15. August)'],
    ['l’ombrellone', 'der Sonnenschirm'], ['il lettino', 'die Liege'], ['la sabbia', 'der Sand'], ['l’asciugamano', 'das Handtuch'], ['fare il bagno', 'baden'], ['prendere il sole', 'sonnenbaden'], ['il sentiero', 'der Weg / der Wanderweg'],
    ['Secondo me.', 'Meiner Meinung nach.'], ['Dipende.', 'Es kommt darauf an.'], ['Hai ragione.', 'Du hast recht.'], ['il mare', 'das Meer']
  ],
  pool: [
    A('Wie viele Regionen hat Italien?', ['20', '9', '12', '50'], 0, 'Italien hat 20 Regionen, Österreich 9 Bundesländer.'),
    A('Was ist „il Po“?', ['der längste Fluss Italiens', 'ein See', 'ein Berg in den Alpen', 'eine Insel'], 0, 'Der Po fließt durch den Norden.'),
    A('Was ist „l’Etna“?', ['ein Vulkan', 'ein Fluss', 'eine Stadt', 'ein Fest'], 0, 'Der Ätna steht auf Sizilien.'),
    A('Was ist die Hauptstadt Italiens?', ['Roma', 'Milano', 'Napoli', 'Torino'], 0, 'Roma ist die Hauptstadt.'),
    A('Wie heißt Florenz auf Italienisch?', ['Firenze', 'Venezia', 'Florenzia', 'Torino'], 0, 'Florenz = Firenze.'),
    A('„Di dove sei?“ – Welche Antwort passt?', ['Sono di Graz.', 'Sono a Graz.', 'Ho Graz.', 'Vengo di Graz.'], 0, 'essere di + Stadt.'),
    A('Lisa ist aus Österreich. Sie sagt:', ['Sono austriaca.', 'Sono austriaco.', 'Sono Austria.', 'Sono di austriaca.'], 0, 'weiblich: austriaca.'),
    A('Wann ist Ferragosto?', ['am 15. August', 'am 1. August', 'am 15. Juli', 'am 26. Oktober'], 0, 'Ferragosto = 15. August.'),
    A('Was wünschst du zu Neujahr?', ['Buon anno!', 'Buona Pasqua!', 'Buon appetito!', 'Buonanotte!'], 0, 'Buon anno = Gutes neues Jahr.'),
    A('Welche Stadt ist für ihren Karneval mit Masken berühmt?', ['Venezia', 'Torino', 'Bari', 'Cagliari'], 0, 'Il Carnevale di Venezia.'),
    A('Was feiert Italien am 2. Juni?', ['die Republik', 'Ostern', 'den Frühling', 'Neujahr'], 0, 'Festa della Repubblica = Nationalfeiertag.'),
    A('Was heißt „prendere il sole“?', ['sonnenbaden', 'die Sonne sehen', 'Schatten suchen', 'schwimmen'], 0, 'wörtlich: die Sonne nehmen.'),
    A('Wie sagst du „Meiner Meinung nach“?', ['Secondo me', 'Per me stesso', 'Con me', 'Dopo di me'], 0, 'secondo me.'),
    L('Di ___ sei?', ['dove'], 'Di dove sei? = Woher bist du?'),
    L('Marco è italian___.', ['o'], 'männlich: -o.', 'Ergänze die Endung.'),
    L('Sara è tedesc___.', ['a'], 'weiblich: -a (mit k-Laut).', 'Ergänze die Endung.'),
    L('Andiamo ___ mare.', ['al'], 'il mare: al mare.'),
    L('Torino è nel ___. (Norden)', ['nord'], 'nel nord = im Norden.'),
    L('Preferisco la montagna ___ è tranquilla. (weil)', ['perché'], 'perché = weil.'),
    L('Il venticinque dicembre è ___.', ['Natale'], 'Natale = Weihnachten.'),
    Z('Strand oder Berge?', ['spiaggia', 'montagna'], [['la sabbia', 0], ['il sentiero', 1], ['il lettino', 0], ['il rifugio', 1], ['l’ombrellone', 0]], 'Sand, Liege, Sonnenschirm am Strand.'),
    Z('Norden oder Süden?', ['nord', 'sud'], [['Milano', 0], ['Bari', 1], ['Torino', 0], ['Napoli', 1], ['Venezia', 0]], 'Mailand, Turin und Venedig im Norden.'),
    Z('Winter oder Sommer?', ['inverno', 'estate'], [['Capodanno', 0], ['Ferragosto', 1], ['Natale', 0], ['l’Epifania', 0], ['fare il bagno al mare', 1]], 'Ferragosto liegt mitten im Sommer.'),
    Z('männlich oder weiblich?', ['m', 'w'], [['austriaca', 1], ['turco', 0], ['slovena', 1], ['tedesco', 0], ['italiana', 1]], '-o männlich, -a weiblich.'),
    K('Klicke alle Städte an.', '*Roma* Po *Bologna* Etna *Palermo* Sicilia *Torino*', 'Roma, Bologna, Palermo, Torino.'),
    K('Klicke alles an, was du am Strand brauchst.', '*asciugamano* quaderno *crema* armadio *ombrellone* sentiero', 'asciugamano, crema und ombrellone.'),
    S('Ordne die Feste im Kalenderjahr.', ['Capodanno', 'l’Epifania', 'la Festa della Repubblica', 'Ferragosto', 'Natale'], '1. Jänner, 6. Jänner, 2. Juni, 15. August, 25. Dezember.', false),
    S('Ordne zu einem Satz.', ['Sono', 'di', 'Salisburgo', 'e', 'parlo', 'tedesco.'], 'Sono di Salisburgo e parlo tedesco.', true),
    H('Mi chiamo Luca, sono di Napoli.', 'Woher kommt Luca?', ['aus Neapel', 'aus Mailand', 'aus Rom', 'aus Turin'], 0, 'Napoli = Neapel.'),
    H('In agosto andiamo al mare in Sardegna.', 'Wann fährt die Familie ans Meer?', ['im August', 'im Juni', 'im Oktober', 'im April'], 0, 'agosto = August.'),
    H('Secondo me il lago è più tranquillo.', 'Was meint die Person?', ['Der See ist ruhiger.', 'Der See ist kälter.', 'Das Meer ist ruhiger.', 'Der See ist zu weit.'], 0, 'più tranquillo = ruhiger.'),
    D('Di dove sei?', ['Di dove sei?'], 'Woher bist du?'),
    D('Preferisco il mare.', ['Preferisco il mare.'], 'Ich mag das Meer lieber.'),
    D('Buon Natale e buon anno!', ['Buon Natale e buon anno!'], 'Frohe Weihnachten und ein gutes neues Jahr!'),
    HV('Zwei planen einen Ausflug und sind sich nicht einig.', [['A', 'Domenica andiamo al mare?'], ['B', 'Dipende. Secondo me c’è troppa gente. Preferisco la montagna.'], ['A', 'Hai ragione. Conosci un sentiero facile?'], ['B', 'Sì, fino al rifugio sono due ore. Porto io i panini.']],
      [['Warum will die zweite Person nicht ans Meer?', ['Es sind zu viele Leute dort.', 'Es ist zu kalt.', 'Es ist zu teuer.'], 0], ['Wie lange geht man bis zur Hütte?', ['zwei Stunden', 'zwölf Stunden', 'eine halbe Stunde'], 0], ['Was bringt die zweite Person mit?', ['belegte Weckerl', 'einen Sonnenschirm', 'eine Landkarte'], 0]],
      'troppa gente = zu viele Leute, due ore = zwei Stunden, i panini = belegte Weckerl.')
  ]
});
