/* it5: Menschen beschreiben: Familie, Aussehen, Beruf */
Object.assign(THEMEN.find(t => t.id === 'it5'), {
  inhalt: [
    { h: 'Die Familie und die Haustiere', html: `
      ${tab(['männlich', 'weiblich', 'Mehrzahl'], [
        [V('il padre') + ' Vater', V('la madre') + ' Mutter', V('i genitori') + ' Eltern'],
        [V('il fratello') + ' Bruder', V('la sorella') + ' Schwester', V('i fratelli') + ' Geschwister'],
        [V('il nonno') + ' Opa', V('la nonna') + ' Oma', V('i nonni') + ' Großeltern'],
        [V('lo zio') + ' Onkel', V('la zia') + ' Tante', V('gli zii')],
        [V('il cugino') + ' Cousin', V('la cugina') + ' Cousine', V('i cugini')],
        [V('il figlio') + ' Sohn', V('la figlia') + ' Tochter', V('i figli') + ' Kinder']
      ])}
      <p>Achtung: ${E('i genitori')} sind die Eltern, ${E('i parenti')} sind die Verwandten. Haustiere (${V('gli animali domestici')}): ${V('il cane')}, ${V('il gatto')}, ${V('il coniglio')} (Hase), ${V('il criceto')} (Hamster), ${V('il pesce')}, ${V('l’uccello')} (Vogel), ${V('la tartaruga')}, ${V('il cavallo')}.</p>` },
    { h: 'Aussehen und Charakter', html: `
      <p><b>Aussehen:</b> ${V('È alto.')} (groß), ${V('È bassa.')} (klein), ${V('È magro.')} (schlank), ${V('È biondo.')}, ${V('È bruna.')} (dunkelhaarig). ${V('Ha i capelli lunghi.')} ${V('Ha i capelli corti e ricci.')} (kurz, lockig; ${V('lisci')} = glatt). ${V('Ha gli occhi azzurri.')} ${V('Porta gli occhiali.')} (Er trägt eine Brille.)</p>
      <p><b>Charakter:</b> ${V('simpatico')}, ${V('antipatico')}, ${V('allegro')} (fröhlich), ${V('timido')} (schüchtern), ${V('sportivo')}, ${V('pigro')} (faul), ${V('gentile')} (nett), ${V('intelligente')}, ${V('divertente')} (lustig), ${V('tranquillo')} (ruhig).</p>` },
    { h: 'Eigenschaftswörter anpassen', html: `
      <p>Das Eigenschaftswort richtet sich nach dem Nomen. Es gibt zwei Typen:</p>
      ${tab(['Typ', 'männlich', 'weiblich', 'Mehrzahl m', 'Mehrzahl w'], [
        ['auf -o', V('alto'), V('alta'), V('alti'), V('alte')],
        ['auf -e', V('gentile'), V('gentile'), V('gentili'), V('gentili')]
      ])}
      <p>Farben wie ${V('blu')}, ${V('rosa')}, ${V('viola')} bleiben immer gleich: ${V('gli occhi blu')}, ${V('le penne rosa')}. Gemischte Gruppen stehen in der männlichen Mehrzahl: ${V('Marco e Anna sono simpatici.')}</p>` },
    { h: 'Besitzwörter: mio, tuo, suo', html: `
      <p>Im Italienischen steht vor dem Besitzwort meistens der Artikel, und es richtet sich nach dem <b>Ding</b>, nicht nach der Person.</p>
      ${tab(['', 'm Einzahl', 'w Einzahl', 'm Mehrzahl', 'w Mehrzahl'], [
        ['mein', V('il mio'), V('la mia'), V('i miei'), V('le mie')],
        ['dein', V('il tuo'), V('la tua'), V('i tuoi'), V('le tue')],
        ['sein, ihr', V('il suo'), V('la sua'), V('i suoi'), V('le sue')]
      ])}
      <p><b>Ausnahme Familie:</b> bei einem einzelnen Familienmitglied steht <b>kein</b> Artikel: ${V('mia madre')}, ${V('tuo fratello')}, ${V('sua sorella')}. Aber in der Mehrzahl und mit Verkleinerung mit Artikel: ${V('i miei genitori')}, ${V('le mie sorelle')}, ${V('la mia sorellina')}.</p>
      <p>${E('suo / sua')} heißt „sein“ und „ihr“: ${V('il suo cane')} kann der Hund von Marco oder von Anna sein.</p>` },
    { h: 'fare und die Berufe', html: `
      ${tab(['', 'fare (machen)'], [['io', V('faccio')], ['tu', V('fai')], ['lui / lei', V('fa')], ['noi', V('facciamo')], ['voi', V('fate')], ['loro', V('fanno')]])}
      <p>Beim Beruf hast du zwei Möglichkeiten: ${V('Mia madre è medico.')} oder ${V('Mia madre fa il medico.')} (mit Artikel). Die Frage: ${V('Che lavoro fa tuo padre?')}</p>
      ${tab(['Beruf', 'm / w'], [
        ['Arzt / Ärztin', V('il medico') + ' · ' + V('la dottoressa')], ['Krankenpfleger/in', V('l’infermiere') + ' · ' + V('l’infermiera')], ['Lehrer/in', V('l’insegnante') + ' (beide)'],
        ['Koch / Köchin', V('il cuoco') + ' · ' + V('la cuoca')], ['Verkäufer/in', V('il commesso') + ' · ' + V('la commessa')], ['Angestellte/r', V('l’impiegato') + ' · ' + V('l’impiegata')],
        ['Ingenieur/in', V('l’ingegnere') + ' · ' + V('l’ingegnera')], ['Anwalt / Anwältin', V('l’avvocato') + ' · ' + V('l’avvocata')], ['Mechaniker/in', V('il meccanico') + ' · ' + V('la meccanica')]
      ])}
      <p class="small">Bei Berufen sind auch männliche Formen für Frauen üblich (z. B. ${E('È avvocato.')}). Die weiblichen Formen verbreiten sich.</p>` }
  ],
  merke: `<p>${E('mio, mia, miei, mie')} richtet sich nach dem Ding.</p><p>Bei einem Familienmitglied kein Artikel: ${E('mia zia')}, aber ${E('i miei zii')}.</p><p>fare: ${E('faccio, fai, fa, facciamo, fate, fanno')}.</p>`,
  fehler: `<p>„La mia madre“ ist falsch: ${E('mia madre')}.</p><p>„i parenti“ sind nicht die Eltern, sondern die Verwandten. Eltern = ${E('i genitori')}.</p><p>${E('la gente')} steht in der Einzahl: ${E('La gente è gentile.')}</p>`,
  eltern: `<p>Lassen Sie eine Person aus der Familie beschreiben, die Sie kennen (Aussehen, Charakter, Beruf), und raten Sie, wer gemeint ist. Achten Sie auf die Endungen -o, -a, -i, -e.</p>`,
  karten: [
    ['la famiglia', 'die Familie'], ['i genitori', 'die Eltern'], ['il fratello', 'der Bruder'], ['la sorella', 'die Schwester'], ['il nonno', 'der Großvater / Opa'], ['la nonna', 'die Großmutter / Oma'], ['lo zio', 'der Onkel'], ['la zia', 'die Tante'], ['il cugino', 'der Cousin'], ['il figlio', 'der Sohn'],
    ['il cane', 'der Hund'], ['il gatto', 'die Katze'], ['il coniglio', 'der Hase / das Kaninchen'], ['il criceto', 'der Hamster'], ['la tartaruga', 'die Schildkröte'],
    ['alto', 'groß'], ['basso', 'klein'], ['biondo', 'blond'], ['i capelli lunghi', 'die langen Haare'], ['gli occhi', 'die Augen'], ['gli occhiali', 'die Brille'],
    ['simpatico', 'sympathisch / nett'], ['timido', 'schüchtern'], ['allegro', 'fröhlich'], ['pigro', 'faul'], ['divertente', 'lustig'], ['tranquillo', 'ruhig'],
    ['il lavoro', 'die Arbeit / der Beruf'], ['il medico', 'der Arzt'], ['il cuoco', 'der Koch'], ['l’ingegnere', 'der Ingenieur'], ['il commesso', 'der Verkäufer'], ['fare', 'machen / tun'], ['mia madre', 'meine Mutter'], ['i miei nonni', 'meine Großeltern']
  ],
  pool: [
    A('Wie sagst du „meine Mutter“?', ['mia madre', 'la mia madre', 'il mio madre', 'mio madre'], 0, 'Einzelnes Familienmitglied: kein Artikel.'),
    A('Wie sagst du „meine Eltern“?', ['i miei genitori', 'miei genitori', 'le mie genitori', 'il mio genitori'], 0, 'Mehrzahl mit Artikel.'),
    A('Wer ist „la zia“?', ['die Tante', 'die Oma', 'die Cousine', 'die Schwester'], 0, 'zia = Tante, zio = Onkel.'),
    A('„Anna è ___.“', ['simpatica', 'simpatico', 'simpatici', 'simpatiche'], 0, 'weiblich Einzahl: -a.'),
    A('„Le mie sorelle sono ___.“', ['gentili', 'gentile', 'gentilissimo', 'gentila'], 0, 'Adjektive auf -e: Mehrzahl -i, auch weiblich.'),
    A('„Marco e Giulia sono ___.“', ['sportivi', 'sportive', 'sportivo', 'sportiva'], 0, 'Gemischt: männliche Mehrzahl.'),
    A('„Ha gli occhi ___.“ (blau, unveränderlich)', ['blu', 'blui', 'blue', 'blua'], 0, 'blu bleibt immer gleich.'),
    A('„Che lavoro ___ tuo padre?“', ['fa', 'fai', 'faccio', 'fanno'], 0, 'er: fa.'),
    A('„Noi ___ i compiti.“', ['facciamo', 'fammo', 'fate', 'fiamo'], 0, 'noi facciamo.'),
    A('Was heißt „Porta gli occhiali“?', ['Er trägt eine Brille.', 'Er bringt die Augen.', 'Er hat blaue Augen.', 'Er trägt Ohrringe.'], 0, 'portare = tragen.'),
    A('Was bedeutet „i suoi fratelli“?', ['seine/ihre Geschwister', 'meine Brüder', 'deine Brüder', 'seine/ihre Schwestern'], 0, 'suo kann „sein“ oder „ihr“ sein.'),
    L('___ (mein) sorella si chiama Lea.', ['Mia'], 'Einzelne Verwandte ohne Artikel.'),
    L('Dove abitano i ___ (deine) nonni?', ['tuoi'], 'männlich Mehrzahl: tuoi.'),
    L('La mia amica ha i capelli ross___.', ['i'], 'i capelli ist männlich Mehrzahl.', 'Ergänze die Endung.'),
    L('I miei genitori sono molto tranquill___.', ['i'], 'Mehrzahl -i.', 'Ergänze die Endung.'),
    L('Tu che cosa ___ (fare) nel weekend?', ['fai'], 'tu fai.'),
    L('Voi ___ (fare) sport?', ['fate'], 'voi fate.'),
    L('Loro ___ (fare) una foto.', ['fanno'], 'loro fanno.'),
    L('Mio zio fa ___ cuoco.', ['il'], 'fare + Artikel + Beruf.', 'Ergänze den Artikel.'),
    Z('männlich oder weiblich?', ['männlich', 'weiblich'], [['il nonno', 0], ['la cugina', 1], ['lo zio', 0], ['la figlia', 1], ['il padre', 0], ['la madre', 1]], 'il/lo männlich, la weiblich.'),
    Z('Mit oder ohne Artikel?', ['ohne Artikel', 'mit Artikel'], [['mio padre', 0], ['i miei zii', 1], ['tua sorella', 0], ['le tue cugine', 1], ['suo nonno', 0], ['la mia sorellina', 1]], 'Ohne Artikel nur bei einem einzelnen Verwandten ohne Verkleinerung.'),
    Z('Aussehen oder Charakter?', ['aspetto', 'carattere'], [['biondo', 0], ['timido', 1], ['alto', 0], ['allegro', 1], ['magro', 0], ['pigro', 1]], 'aspetto = Aussehen, carattere = Charakter.'),
    K('Klicke alle Haustiere an.', '*cane* nonno *gatto* zio *criceto* sorella *tartaruga*', 'cane, gatto, criceto, tartaruga.'),
    K('Klicke alle weiblichen Formen an.', '*alta* basso *bionda* simpatico *rossa* *allegra* timido', 'alta, bionda, rossa und allegra enden auf -a.'),
    S('Ordne zu einem Satz.', ['Mio', 'fratello', 'ha', 'i', 'capelli', 'corti.'], 'Mio fratello ha i capelli corti.', true),
    S('Ordne zu einer Frage.', ['Come', 'si', 'chiama', 'tua', 'madre?'], 'Come si chiama tua madre?', true),
    S('Ordne die Verbformen von „fare“ nach der Person (io bis loro).', ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], 'faccio, fai, fa, facciamo, fate, fanno.'),
    H('Mia nonna ha sette gatti.', 'Was hat die Oma?', ['sieben Katzen', 'sechs Katzen', 'sieben Hunde', 'siebzehn Katzen'], 0, 'sette gatti.'),
    H('Mio cugino è alto e porta gli occhiali.', 'Wie sieht der Cousin aus?', ['groß und mit Brille', 'klein und mit Brille', 'groß und blond', 'groß und mit Bart'], 0, 'alto = groß, occhiali = Brille.'),
    H('Sua sorella fa la cuoca.', 'Welchen Beruf hat die Schwester?', ['Köchin', 'Ärztin', 'Verkäuferin', 'Lehrerin'], 0, 'la cuoca = die Köchin.'),
    D('I miei genitori sono simpatici.', ['I miei genitori sono simpatici.'], 'Meine Eltern sind nett.'),
    D('Mio nonno ha un cane.', ['Mio nonno ha un cane.'], 'Mein Opa hat einen Hund. ha mit h.'),
    D('Che lavoro fai?', ['Che lavoro fai?'], 'Was arbeitest du?'),
    HV('Eine Schülerin zeigt ein Familienfoto.', [['A', 'Guarda, questa è la mia famiglia.'], ['B', 'Chi è la ragazza con i capelli ricci?'], ['A', 'È mia sorella Elena. Ha undici anni ed è molto allegra.'], ['B', 'E l’uomo alto?'], ['A', 'È mio padre. Fa l’ingegnere. Mia madre è infermiera.']],
      [['Wer hat lockige Haare?', ['die Schwester', 'die Mutter', 'die Oma'], 0], ['Wie alt ist Elena?', ['11', '12', '17'], 0], ['Welchen Beruf hat die Mutter?', ['Krankenschwester', 'Ingenieurin', 'Köchin'], 0]],
      'capelli ricci = lockig, undici = 11, infermiera = Krankenschwester, ingegnere = Ingenieur.')
  ]
});
