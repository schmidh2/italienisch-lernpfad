/* it9: Einkaufen und kochen: Zutaten und Mengen */
Object.assign(THEMEN.find(t => t.id === 'it9'), {
  inhalt: [
    { h: 'Lebensmittel und Zutaten', html: `
      <p>Die Zutaten eines Rezepts heißen ${V('gli ingredienti')}.</p>
      ${tab(['Grundzutaten', 'Gemüse', 'Fleisch, Fisch, Milch'], [
        [V('la pasta'), V('il pomodoro') + ' Paradeiser', V('la carne') + ' Fleisch'],
        [V('il riso') + ' Reis', V('la cipolla') + ' Zwiebel', V('il pollo') + ' Huhn'],
        [V('la farina') + ' Mehl', V('l’aglio') + ' Knoblauch', V('il prosciutto') + ' Schinken'],
        [V('lo zucchero') + ' Zucker', V('la patata') + ' Erdapfel', V('il pesce') + ' Fisch'],
        [V('il sale') + ' Salz', V('la carota') + ' Karotte', V('il latte') + ' Milch'],
        [V('l’olio') + ' Öl', V('l’insalata') + ' Salat', V('il formaggio') + ' Käse'],
        [V('il pane') + ' Brot', V('il basilico') + ' Basilikum', V('l’uovo') + ' Ei, Mz. ' + V('le uova')]
      ])}
      <p>Ein Sonderfall: ${E('l’uovo')} ist männlich, die Mehrzahl ${E('le uova')} ist weiblich.</p>` },
    { h: 'Mengenangaben', html: `
      <p>Nach einer Menge steht ${E('di')} ohne Artikel: ${V('un chilo di pomodori')}.</p>
      ${tab(['Menge', 'Deutsch'], [
        [V('un chilo di'), 'ein Kilo'], [V('mezzo chilo di'), 'ein halbes Kilo'], [V('un etto di'), '10 dag (100 g)'], [V('due etti di'), '20 dag'],
        [V('un litro di'), 'ein Liter'], [V('una bottiglia di'), 'eine Flasche'], [V('un pacco di'), 'eine Packung'], [V('una lattina di'), 'eine Dose (Getränk)'],
        [V('un barattolo di'), 'ein Glas, eine Dose (Marmelade)'], [V('un po’ di'), 'ein bisschen'], [V('un pizzico di'), 'eine Prise'], [V('quanto basta') + ' (q.b.)', 'nach Geschmack']
      ])}
      <p>${E('molto, poco, troppo')} richten sich vor einem Nomen nach ihm: ${V('molta pasta')}, ${V('molti pomodori')}, ${V('poche uova')}, ${V('troppo sale')}. Vor einem Eigenschaftswort bleiben sie unverändert: ${V('La pasta è molto buona.')}</p>` },
    { h: 'Im Geschäft und in der Küche', html: `
      ${tab(['Du sagst', 'Deutsch'], [
        [V('Mi dia due etti di prosciutto, per favore.'), 'Geben Sie mir bitte 20 dag Schinken.'],
        [V('Ha dei pomodori?'), 'Haben Sie Paradeiser?'],
        [V('Quanto viene al chilo?'), 'Was kostet das pro Kilo?'],
        [V('Cosa cuciniamo stasera?'), 'Was kochen wir heute Abend?'],
        [V('Io porto il dolce.'), 'Ich bringe die Nachspeise mit.'],
        [V('Chi compra le bibite?'), 'Wer kauft die Getränke?']
      ])}
      <p>So lädst du zum gemeinsamen Kochen ein: ${V('Sabato cuciniamo insieme?')} (Kochen wir am Samstag gemeinsam?) ${V('Io compro le verdure.')} (Ich kaufe das Gemüse.)</p>` },
    { h: 'Gerichte bewerten', html: `
      ${tab(['Positiv', 'Kritik'], [
        [V('Che buono!'), V('È un po’ salato.')], [V('È squisito!'), V('È troppo piccante.')], [V('Mi piace molto.'), V('È troppo dolce.')],
        [V('Complimenti al cuoco!'), V('È un po’ freddo.')], [V('È delizioso.'), V('Non mi piace molto.')]
      ])}
      <p>Höflich bleiben: Statt ${E('È cattivo')} sagst du besser ${V('Non è il mio gusto.')} (Das ist nicht mein Geschmack.)</p>` },
    { h: 'volere und bere', html: `
      ${tab(['', 'volere', 'bere'], [
        ['io', V('voglio'), V('bevo')], ['tu', V('vuoi'), V('bevi')], ['lui / lei', V('vuole'), V('beve')],
        ['noi', V('vogliamo'), V('beviamo')], ['voi', V('volete'), V('bevete')], ['loro', V('vogliono'), V('bevono')]
      ])}
      <p>Höflich bestellen weiter mit ${E('vorrei')}.</p>` }
  ],
  merke: `<p>Menge + ${E('di')}: ${E('un litro di latte')}.</p><p>${E('molto/a/i/e')} vor Nomen anpassen.</p><p>${E('l’uovo, le uova')}.</p>`,
  fehler: `<p>„un chilo dei pomodori“: ${E('un chilo di pomodori')}.</p><p>„molto pasta“: ${E('molta pasta')}.</p><p>${E('il peperone')} ist der Paprika, ${E('il pepe')} der Pfeffer. Die Salami heißt ${E('il salame')}.</p>`,
  eltern: `<p>Planen Sie gemeinsam ein erfundenes Menü auf Italienisch und schreiben Sie eine Einkaufsliste mit Mengen. Am Ende wird das „Essen“ bewertet.</p>`,
  karten: [
    ['gli ingredienti', 'die Zutaten'], ['il pane', 'das Brot'], ['il riso', 'der Reis'], ['la carne', 'das Fleisch'], ['il pollo', 'das Huhn'], ['il pesce', 'der Fisch'], ['il formaggio', 'der Käse'], ['l’uovo', 'das Ei'], ['le uova', 'die Eier'], ['il latte', 'die Milch'], ['il burro', 'die Butter'],
    ['il sale', 'das Salz'], ['lo zucchero', 'der Zucker'], ['la farina', 'das Mehl'], ['l’olio', 'das Öl'], ['il pomodoro', 'die Tomate / der Paradeiser'], ['la cipolla', 'die Zwiebel'], ['l’aglio', 'der Knoblauch'], ['la patata', 'die Kartoffel / der Erdapfel'], ['la carota', 'die Karotte'],
    ['un etto', 'hundert Gramm'], ['un chilo', 'ein Kilo'], ['un litro', 'ein Liter'], ['una bottiglia', 'eine Flasche'], ['un po’ di', 'ein bisschen'], ['troppo', 'zu viel'], ['poco', 'wenig'],
    ['cucinare', 'kochen'], ['Che buono!', 'Wie gut!'], ['squisito', 'köstlich'], ['salato', 'salzig'], ['dolce', 'süß'], ['piccante', 'scharf'], ['volere', 'wollen'], ['bere', 'trinken']
  ],
  pool: [
    A('„Un chilo ___ patate.“', ['di', 'delle', 'da', 'con'], 0, 'Menge + di.'),
    A('„Compriamo ___ pane?“ (ein bisschen)', ['un po’ di', 'un po’', 'poco di un', 'una po’ di'], 0, 'un po’ di pane.'),
    A('„Ci sono ___ pomodori.“ (viele)', ['molti', 'molto', 'molte', 'molta'], 0, 'pomodori: männlich Mehrzahl.'),
    A('„La torta è ___ buona.“ (sehr)', ['molto', 'molta', 'molti', 'molte'], 0, 'vor Adjektiv unverändert.'),
    A('Was ist „un etto“?', ['100 Gramm', '1 Gramm', '10 Gramm', '1 Kilo'], 0, 'etto = 100 g = 10 dag.'),
    A('Was ist die Mehrzahl von „l’uovo“?', ['le uova', 'gli uovi', 'le uove', 'i uovi'], 0, 'unregelmäßig: le uova.'),
    A('Die Suppe hat zu viel Salz. Was sagst du höflich?', ['È un po’ salata.', 'È squisita!', 'È troppo dolce.', 'È fredda.'], 0, 'salato = salzig.'),
    A('„Voi ___ un caffè?“', ['volete', 'voglete', 'vogliete', 'vuolete'], 0, 'voi volete.'),
    A('„Loro ___ acqua.“', ['bevono', 'bevano', 'beono', 'bevete'], 0, 'bere: bevono.'),
    A('Was bedeutet „il peperone“?', ['der Paprika', 'der Pfeffer', 'die Salami', 'die Peperoni-Pizza'], 0, 'peperone = Paprika!'),
    A('Was ist „quanto basta“?', ['nach Geschmack', 'sehr viel', 'gar nichts', 'genau ein Liter'], 0, 'quanto basta = so viel wie nötig.'),
    L('Due litri ___ latte.', ['di'], 'Menge + di.'),
    L('Mi ___ due etti di salame.', ['dia'], 'Mi dia = Geben Sie mir.'),
    L('Io ___ (volere) cucinare la pasta.', ['voglio'], 'io voglio.'),
    L('Tu che cosa ___ (bere)?', ['bevi'], 'tu bevi.'),
    L('Ci vuole un pizzico ___ sale.', ['di'], 'un pizzico di = eine Prise.'),
    L('Ho molt___ fame.', ['a'], 'la fame ist weiblich.', 'Ergänze die Endung.'),
    L('Ci sono poch___ uova.', ['e'], 'le uova ist weiblich Mehrzahl, mit h.', 'Ergänze die Endung.'),
    L('Una bottigli___ di olio.', ['a'], 'la bottiglia.', 'Ergänze die Endung.'),
    Z('Welche Menge passt?', ['un litro', 'un etto', 'un pacco'], [['di latte', 0], ['di prosciutto', 1], ['di pasta', 2], ['di succo', 0], ['di salame', 1], ['di biscotti', 2]], 'Flüssiges in Litern, Aufschnitt in etti, Trockenes in Packungen.'),
    Z('molto, molta, molti oder molte?', ['molto', 'molta', 'molti', 'molte'], [['pane', 0], ['carne', 1], ['pomodori', 2], ['patate', 3], ['zucchero', 0], ['pasta', 1]], 'Die Endung richtet sich nach dem Nomen.'),
    Z('Lob oder Kritik?', ['Lob', 'Kritik'], [['Che buono!', 0], ['È troppo salato.', 1], ['È squisito!', 0], ['È un po’ freddo.', 1], ['Complimenti!', 0]], 'troppo und un po’ salato/freddo sind Kritik.'),
    K('Klicke alle Gemüsesorten an.', '*cipolla* formaggio *carota* farina *pomodoro* burro', 'cipolla, carota, pomodoro.'),
    K('Klicke alle Mengenangaben an.', '*chilo* pane *litro* latte *etto* *pizzico* cena', 'chilo, litro, etto, pizzico.'),
    S('Ordne zu einem Satz.', ['Mi', 'dia', 'un', 'etto', 'di', 'formaggio,', 'per', 'favore.'], 'Mi dia un etto di formaggio, per favore.', true),
    S('Ordne die Schritte für Nudeln mit Paradeisern.', ['Tagliamo i pomodori.', 'Cuciniamo il sugo.', 'Cuciniamo la pasta.', 'Mettiamo il sugo sulla pasta.', 'Buon appetito!'], 'schneiden, Sauce kochen, Nudeln kochen, mischen, essen.', false),
    H('Vorrei mezzo chilo di pomodori.', 'Wie viel wird verlangt?', ['ein halbes Kilo Paradeiser', 'ein Kilo Paradeiser', 'eine halbe Packung Erdäpfel', 'fünf Kilo Paradeiser'], 0, 'mezzo chilo = 500 g.'),
    H('La pizza è squisita, complimenti!', 'Wie findet die Person die Pizza?', ['köstlich', 'zu scharf', 'kalt', 'zu salzig'], 0, 'squisita = köstlich.'),
    H('Io porto il dolce e tu compri le bibite.', 'Wer kauft die Getränke?', ['„du“', '„ich“', 'beide', 'niemand'], 0, 'tu compri = du kaufst.'),
    D('Un chilo di patate, per favore.', ['Un chilo di patate, per favore.'], 'Ein Kilo Erdäpfel, bitte.'),
    D('Chi cucina stasera?', ['Chi cucina stasera?'], 'Wer kocht heute Abend?'),
    D('È troppo piccante.', ['È troppo piccante.'], 'Es ist zu scharf.'),
    HV('Zwei bereiten ein Picknick vor.', [['A', 'Per il picnic faccio i panini. Che cosa manca?'], ['B', 'Mancano due etti di formaggio e un chilo di mele.'], ['A', 'Compro tutto io. E da bere?'], ['B', 'Porto due bottiglie di acqua. E mia nonna fa una torta di carote!']],
      [['Wie viel Käse brauchen sie?', ['20 dag', '10 dag', '2 Kilo'], 0], ['Was wird zu trinken mitgenommen?', ['Wasser', 'Saft', 'Limonade'], 0], ['Wer bäckt den Kuchen?', ['die Oma', 'die erste Person', 'niemand'], 0]],
      'manca / mancano = fehlt / fehlen, due etti = 20 dag, torta di carote = Karottenkuchen.')
  ]
});
