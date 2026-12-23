/* it0: Erste Wörter und richtige Aussprache */
Object.assign(THEMEN.find(t => t.id === 'it0'), {
  inhalt: [
    { h: 'Benvenuti! Warum du schon mehr Italienisch kannst, als du glaubst', html: `
      <p>Herzlich willkommen, ${V('benvenuti')}! Italienisch begegnet dir ständig: auf der Speisekarte, in Liedern, im Urlaub und in der Musik. Wörter wie ${V('pizza')}, ${V('gelato')}, ${V('spaghetti')}, ${V('cappuccino')}, ${V('piano')}, ${V('allegro')} oder ${V('ciao')} kennst du vermutlich längst. Auch aus dem Englischen und aus Latein-Fremdwörtern kannst du vieles erraten: ${V('la musica')}, ${V('il problema')}, ${V('l’università')}, ${V('fantastico')}.</p>
      <p>Das Schöne am Italienischen: Man schreibt es fast so, wie man es spricht. Wenn du ein paar Regeln kennst, kannst du jedes neue Wort gleich richtig vorlesen.</p>` },
    { h: 'Begrüßen und verabschieden', html: `
      <p>Es kommt darauf an, <b>wen</b> du begrüßt. Unter Jugendlichen und in der Familie sagst du <b>tu</b> („du“). Erwachsene, die du nicht gut kennst, sprichst du mit <b>Lei</b> an („Sie“, wörtlich „sie“ in der Einzahl, man schreibt es oft groß).</p>
      ${tab(['Italienisch', 'Deutsch', 'Wann?'], [
        [V('Ciao!'), 'Hallo! / Servus! / Tschüss!', 'unter Freunden, beim Kommen und beim Gehen'],
        [V('Buongiorno!'), 'Guten Morgen! / Guten Tag!', 'höflich, bis zum Nachmittag'],
        [V('Buonasera!'), 'Guten Abend!', 'höflich, ab dem späteren Nachmittag'],
        [V('Buonanotte!'), 'Gute Nacht!', 'nur vor dem Schlafengehen'],
        [V('Salve!'), 'Grüß Gott! / Guten Tag!', 'neutral, wenn du zwischen du und Sie schwankst'],
        [V('Arrivederci!'), 'Auf Wiedersehen!', 'höflich beim Gehen'],
        [V('A presto!'), 'Bis bald!', 'beim Gehen'],
        [V('A domani!'), 'Bis morgen!', 'beim Gehen'],
        [V('Ci vediamo!'), 'Wir sehen uns!', 'locker']
      ])}` },
    { h: 'Die Sprache im Klassenzimmer', html: `
      <p>Mit diesen Sätzen kommst du schon in der ersten Stunde durch, ohne ins Deutsche zu wechseln. Lerne sie auswendig.</p>
      ${tab(['Du sagst', 'Das heißt'], [
        [V('Come si dice „Hund“ in italiano?'), 'Wie sagt man „Hund“ auf Italienisch?'],
        [V('Che cosa significa „cane“?'), 'Was bedeutet „cane“?'],
        [V('Come si scrive?'), 'Wie schreibt man das?'],
        [V('Non ho capito.'), 'Ich habe nicht verstanden.'],
        [V('Può ripetere, per favore?'), 'Können Sie das bitte wiederholen?'],
        [V('Più lentamente, per favore.'), 'Langsamer, bitte.'],
        [V('Non lo so.'), 'Ich weiß es nicht.'],
        [V('Posso andare in bagno?'), 'Darf ich auf die Toilette gehen?'],
        [V('Ho una domanda.'), 'Ich habe eine Frage.']
      ])}
      ${tab(['Die Lehrkraft sagt', 'Das heißt'], [
        [V('Aprite il libro.'), 'Schlagt das Buch auf.'],
        [V('Ascoltate.'), 'Hört zu.'],
        [V('Ripetete.'), 'Sprecht nach.'],
        [V('Scrivete.'), 'Schreibt.'],
        [V('Leggete.'), 'Lest.'],
        [V('Tutto chiaro?'), 'Alles klar?']
      ])}` },
    { h: 'Das Alphabet', html: `
      <p>Das italienische Alphabet hat 21 Buchstaben. Jeder hat einen Namen, den du zum Buchstabieren brauchst.</p>
      ${tab(['Buchstabe', 'Name', 'Buchstabe', 'Name'], [
        ['a', V('a'), 'm', V('emme')], ['b', V('bi'), 'n', V('enne')], ['c', V('ci'), 'o', V('o')], ['d', V('di'), 'p', V('pi')],
        ['e', V('e'), 'q', V('cu')], ['f', V('effe'), 'r', V('erre')], ['g', V('gi'), 's', V('esse')], ['h', V('acca'), 't', V('ti')],
        ['i', V('i'), 'u', V('u')], ['l', V('elle'), 'v', V('vu')], ['', '', 'z', V('zeta')]
      ])}
      <p><b>j, k, w, x, y</b> kommen nur in Fremdwörtern vor: ${V('i lunga')}, ${V('cappa')}, ${V('doppia vu')}, ${V('ics')}, ${V('ipsilon')}.</p>` },
    { h: 'So sprichst du richtig: die wichtigsten Regeln', html: `
      <p>Die Vokale <b>a, e, i, o, u</b> sprichst du immer klar aus, auch am Wortende. Es gibt kein stummes e. Die Betonung liegt meistens auf der vorletzten Silbe: ${V('amico')}, ${V('gelato')}. Steht am Ende ein Akzent, betonst du die letzte Silbe: ${V('città')}, ${V('perché')}.</p>
      ${tab(['Schreibung', 'Klingt wie', 'Beispiele'], [
        ['ca, co, cu', 'k', V('casa') + ' ' + V('come') + ' ' + V('cubo')],
        ['ce, ci', 'tsch', V('cena') + ' ' + V('cinema')],
        ['che, chi', 'ke, ki', V('anche') + ' ' + V('chiave')],
        ['ga, go, gu', 'g', V('gatto') + ' ' + V('gola') + ' ' + V('gusto')],
        ['ge, gi', 'dsch (wie in „Dschungel“)', V('gelato') + ' ' + V('giro')],
        ['ghe, ghi', 'ge, gi (wie in „Geige“)', V('spaghetti') + ' ' + V('ghiaccio')],
        ['gli', 'l und j in einem Laut', V('famiglia')],
        ['gn', 'nj (wie in „Champagner“)', V('gnocchi')],
        ['sce, sci', 'sch', V('pesce') + ' ' + V('sciarpa')],
        ['h', 'stumm', V('hotel') + ' ' + V('ho')],
        ['r', 'mit der Zungenspitze gerollt', V('Roma')]
      ])}
      <p>Vor <b>a, o, u</b> zeigt ein <b>i</b> bei c und g nur an, dass weich gesprochen wird: ${V('ciao')} klingt ungefähr wie „tschao“, ${V('giorno')} wie „dschorno“.</p>
      <p><b>Doppelkonsonanten</b> hältst du länger. Das ändert oft die Bedeutung: ${V('nonno')} (Großvater) und ${V('nono')} (der neunte), ${V('sete')} (Durst) und ${V('sette')} (sieben).</p>` }
  ],
  merke: `<p><b>c</b> und <b>g</b> sind vor <b>e</b> und <b>i</b> weich (tsch, dsch), sonst hart (k, g). Ein <b>h</b> dazwischen macht sie wieder hart: ${E('che')}, ${E('spaghetti')}.</p><p>${E('tu')} für Freunde und Familie, ${E('Lei')} für Erwachsene, die du siezt.</p>`,
  fehler: `<p>Nicht „tschau“ zur Frau Direktorin! ${E('Ciao')} ist locker. Höflich sagst du ${E('Buongiorno')} oder ${E('Arrivederci')}.</p><p>${E('Bruschetta')} spricht man „brusketta“, nicht „bruschetta“ wie mit deutschem sch.</p>`,
  eltern: `<p>In diesem Kapitel geht es um Begrüßungen, Sätze für den Unterricht und die Aussprache. Lassen Sie die Antwort laut sprechen und hören Sie danach mit 🔊 nach: Sind c und g richtig, werden alle Vokale ausgesprochen, sind die Doppelbuchstaben länger?</p>`,
  karten: [
    ['Ciao!', 'Hallo!'], ['Buongiorno!', 'Guten Tag!'], ['Buonasera!', 'Guten Abend!'], ['Buonanotte!', 'Gute Nacht!'], ['Arrivederci!', 'Auf Wiedersehen!'],
    ['A presto!', 'Bis bald!'], ['A domani!', 'Bis morgen!'], ['Ci vediamo!', 'Wir sehen uns!'], ['Salve!', 'Grüß Gott!'], ['Benvenuti!', 'Willkommen!'],
    ['per favore', 'bitte'], ['grazie', 'danke'], ['prego', 'bitte sehr / gern geschehen'], ['scusa', 'entschuldige'], ['scusi', 'entschuldigen Sie'],
    ['sì', 'ja'], ['no', 'nein'], ['Non ho capito.', 'Ich habe nicht verstanden.'], ['Può ripetere, per favore?', 'Können Sie das bitte wiederholen?'],
    ['Come si scrive?', 'Wie schreibt man das?'], ['Che cosa significa?', 'Was bedeutet das?'], ['Non lo so.', 'Ich weiß es nicht.'],
    ['Posso andare in bagno?', 'Darf ich auf die Toilette gehen?'], ['Ho una domanda.', 'Ich habe eine Frage.'], ['Più lentamente, per favore.', 'Langsamer, bitte.'],
    ['Ascoltate.', 'Hört zu.'], ['Ripetete.', 'Sprecht nach.'], ['Scrivete.', 'Schreibt.'], ['Leggete.', 'Lest.'], ['Aprite il libro.', 'Schlagt das Buch auf.'],
    ['Tutto chiaro?', 'Alles klar?'], ['il libro', 'das Buch'], ['la domanda', 'die Frage']
  ],
  pool: [
    A('Du triffst am Vormittag die Mutter einer Freundin. Was sagst du höflich?', ['Buongiorno!', 'Buonanotte!', 'Ciao bella!', 'A domani!'], 0, 'Buongiorno ist der höfliche Gruß am Tag.'),
    A('Du gehst schlafen. Was sagst du?', ['Buonanotte!', 'Buonasera!', 'Buongiorno!', 'Salve!'], 0, 'Buonanotte sagt man nur vor dem Schlafengehen.'),
    A('Was bedeutet „A presto“?', ['Bis bald', 'Guten Appetit', 'Sehr schnell', 'Bitte sehr'], 0, 'a presto = bis bald.'),
    A('Welches Wort passt beim Kommen und beim Gehen unter Freunden?', ['Ciao', 'Arrivederci', 'Buonanotte', 'Prego'], 0, 'Ciao heißt Hallo und Tschüss.'),
    A('Du hast etwas nicht verstanden. Was sagst du?', ['Non ho capito.', 'Ho capito.', 'Non ho fame.', 'Tutto chiaro.'], 0, 'capire = verstehen.'),
    A('Wie fragst du, wie man etwas schreibt?', ['Come si scrive?', 'Come si dice?', 'Che cosa significa?', 'Come stai?'], 0, 'scrivere = schreiben.'),
    A('Wie klingt das c in „cinema“?', ['wie tsch', 'wie k', 'wie z in „Zahn“', 'es ist stumm'], 0, 'c vor i und e klingt wie tsch.'),
    A('Wie klingt das ch in „chiave“?', ['wie k', 'wie tsch', 'wie ch in „ich“', 'wie sch'], 0, 'h macht das c hart: che, chi klingen wie ke, ki.'),
    A('Welches Wort beginnt mit dem Laut „dsch“?', ['gelato', 'gatto', 'ghiaccio', 'gola'], 0, 'g vor e und i klingt wie dsch.'),
    A('Wie klingt „gn“ in „gnocchi“?', ['wie nj', 'wie g und n getrennt', 'wie ng in „Ding“', 'wie nur n'], 0, 'gn klingt wie nj in „Champagner“.'),
    A('Welcher Buchstabe wird nie gesprochen?', ['h', 'r', 'v', 'z'], 0, 'h ist im Italienischen stumm.'),
    A('Wie heißt der Buchstabe H auf Italienisch?', ['acca', 'effe', 'esse', 'elle'], 0, 'h = acca.'),
    L('Bei Erwachsenen, die du nicht kennst, sagst du nicht „tu“, sondern ___.', ['Lei'], 'Lei ist die Höflichkeitsform.'),
    L('Come si ___ „Haus“ in italiano?', ['dice'], 'Come si dice …? = Wie sagt man …?'),
    L('Più lentamente, per ___.', ['favore'], 'per favore = bitte.'),
    L('Non lo ___.', ['so'], 'Non lo so. = Ich weiß es nicht.'),
    L('Buon___! (vor dem Schlafen)', ['anotte'], 'Buonanotte.', 'Ergänze das Wort.'),
    Z('Kommen oder gehen?', ['beim Kommen', 'beim Gehen'], [['Buongiorno', 0], ['Arrivederci', 1], ['Benvenuti', 0], ['A domani', 1], ['A presto', 1]], 'Arrivederci, a domani und a presto sagt man beim Abschied.'),
    Z('Harter oder weicher Laut beim c?', ['hart (k)', 'weich (tsch)'], [['casa', 0], ['cena', 1], ['chiave', 0], ['cinema', 1], ['cubo', 0], ['ciao', 1]], 'Weich nur vor e und i ohne h dazwischen.'),
    Z('Wer sagt das?', ['die Lehrkraft', 'du'], [['Aprite il libro.', 0], ['Non ho capito.', 1], ['Ripetete.', 0], ['Posso andare in bagno?', 1], ['Scrivete.', 0]], 'Aprite, ripetete, scrivete sind Aufforderungen an die Klasse.'),
    K('Klicke alle Wörter an, die man zur Begrüßung sagen kann.', '*Ciao* grazie *Buongiorno* prego *Salve* libro *Buonasera*', 'Ciao, Buongiorno, Salve und Buonasera sind Grüße.'),
    K('Klicke die Wörter an, in denen man „dsch“ hört.', '*gelato* gatto *giro* ghiaccio *giorno* spaghetti', 'g vor e/i und gio klingen wie dsch, gh ist hart.'),
    S('Ordne die Wörter zu einer Frage.', ['Come', 'si', 'dice', 'in', 'italiano?'], 'Come si dice in italiano?', true),
    S('Ordne die Wörter zu einer Bitte.', ['Può', 'ripetere,', 'per', 'favore?'], 'Può ripetere, per favore?', true),
    S('Ordne die Grüße nach der Tageszeit, vom Morgen bis zur Nacht.', ['Buongiorno', 'Buonasera', 'Buonanotte'], 'Buongiorno, Buonasera, Buonanotte.'),
    H('Buonasera, signora.', 'Was hörst du?', ['einen Gruß am Abend', 'einen Gruß am Morgen', 'einen Abschied vor dem Schlafen', 'einen Dank'], 0, 'buonasera = guten Abend.'),
    H('Non ho capito.', 'Was sagt die Person?', ['Sie hat nicht verstanden.', 'Sie weiß es leider nicht.', 'Sie hat eine Frage.', 'Sie will gehen.'], 0, 'Non ho capito = ich habe nicht verstanden.'),
    H('Aprite il libro, per favore.', 'Was sollt ihr tun?', ['das Buch aufschlagen', 'das Buch schließen', 'zuhören', 'schreiben'], 0, 'aprite = öffnet.'),
    D('Ciao, a domani!', ['Ciao, a domani!'], 'Tschüss, bis morgen!'),
    D('Arrivederci!', ['Arrivederci!'], 'Auf Wiedersehen. Achte auf das doppelte r.'),
    D('Grazie mille!', ['Grazie mille!'], 'Vielen Dank! mille hat zwei l.'),
    HV('Hör das kurze Gespräch am Schultor.', [['A', 'Buongiorno, professoressa!'], ['B', 'Ciao, Sara. Tutto bene?'], ['A', 'Sì, grazie. Ho una domanda.'], ['B', 'Dopo la lezione, va bene?'], ['A', 'Va bene. A dopo!']],
      [['Wen grüßt Sara?', ['eine Lehrerin', 'eine Freundin', 'ihre Mutter'], 0], ['Was hat Sara?', ['eine Frage', 'ein neues Buch', 'keine Zeit'], 0], ['Wann reden sie weiter?', ['nach der Stunde', 'morgen', 'sofort'], 0]],
      'dopo la lezione = nach der Stunde, a dopo = bis später.')
  ]
});
