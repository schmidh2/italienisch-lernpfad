/* it1: Das bin ich: Name, Alter, Kontakt */
Object.assign(THEMEN.find(t => t.id === 'it1'), {
  inhalt: [
    { h: 'Wie heißt du? Wie geht’s?', html: `
      <p>Beim Kennenlernen brauchst du immer dieselben Fragen. Sprich sie laut nach, dann sitzen sie bald wie von selbst.</p>
      ${tab(['Frage', 'Antwort'], [
        [V('Come ti chiami?') + '<br><span class="small">Wie heißt du?</span>', V('Mi chiamo Sara.') + ' ' + V('Sono Sara.')],
        [V('E tu?') + '<br><span class="small">Und du?</span>', V('Io sono Paolo.')],
        [V('Come stai?') + '<br><span class="small">Wie geht es dir?</span>', V('Bene, grazie.') + ' ' + V('Benissimo!') + ' ' + V('Così così.') + ' ' + V('Non molto bene.')],
        [V('Come sta?') + '<br><span class="small">Wie geht es Ihnen?</span>', V('Molto bene, grazie. E Lei?')],
        [V('Lui chi è?') + '<br><span class="small">Wer ist er?</span>', V('È Marco, un amico.')]
      ])}
      <p>Wenn du dich freust, jemanden kennenzulernen, sagst du ${V('Piacere!')}.</p>
      <p>Schon jetzt triffst du zwei wichtige Verben: <b>essere</b> (sein) und <b>chiamarsi</b> (heißen). Vorerst lernst du sie als feste Sätze: ${V('io sono')}, ${V('tu sei')}, ${V('lui è')} und ${V('mi chiamo')}, ${V('ti chiami')}, ${V('si chiama')}.</p>` },
    { h: 'Wie alt bist du? Die Zahlen von 0 bis 20', html: `
      <p>Im Italienischen <b>hat</b> man Jahre, man „ist“ sie nicht: ${V('Ho quindici anni.')} heißt wörtlich „Ich habe fünfzehn Jahre“. Die Frage lautet ${V('Quanti anni hai?')}</p>
      ${tab(['Zahl', 'Italienisch', 'Zahl', 'Italienisch'], [
        ['0', V('zero'), '11', V('undici')], ['1', V('uno'), '12', V('dodici')], ['2', V('due'), '13', V('tredici')], ['3', V('tre'), '14', V('quattordici')],
        ['4', V('quattro'), '15', V('quindici')], ['5', V('cinque'), '16', V('sedici')], ['6', V('sei'), '17', V('diciassette')], ['7', V('sette'), '18', V('diciotto')],
        ['8', V('otto'), '19', V('diciannove')], ['9', V('nove'), '20', V('venti')], ['10', V('dieci'), '', '']
      ])}
      <p>Ein kleiner Trick: Von 11 bis 16 steht die Einerzahl vorne (${E('quin-dici')} = fünf-zehn), ab 17 steht die Zehn vorne (${E('dicia-sette')} = zehn-sieben).</p>` },
    { h: 'Telefonnummer und Kontakt', html: `
      <p>${V('Qual è il tuo numero di telefono?')} Die Antwort beginnt meist mit ${V('Il mio numero è')} und dann folgen die Ziffern einzeln oder in Gruppen.</p>
      <p>Für E-Mail-Adressen brauchst du: ${V('chiocciola')} (@, wörtlich „Schnecke“), ${V('punto')} (.), ${V('trattino')} (-), ${V('trattino basso')} (_). Beispiel: „sara punto rossi chiocciola posta punto it“. Frage: ${V('Qual è la tua mail?')} In sozialen Netzwerken: ${V('Mi trovi online.')} (Du findest mich online.)</p>
      <p class="small">Gib echte Adressen und Nummern nur Menschen, die du kennst. Zum Üben erfindest du welche.</p>` },
    { h: 'Sprachen und Vorlieben', html: `
      <p>${V('Che lingue parli?')} heißt „Welche Sprachen sprichst du?“. Antworte mit ${V('Parlo')} und der Sprache: ${V('Parlo tedesco, inglese e un po’ di italiano.')}</p>
      ${tab(['Sprache', 'Sprache', 'Sprache'], [
        [V('il tedesco') + ' Deutsch', V('l’inglese') + ' Englisch', V('l’italiano') + ' Italienisch'],
        [V('il francese') + ' Französisch', V('lo spagnolo') + ' Spanisch', V('il turco') + ' Türkisch'],
        [V('il serbo') + ' Serbisch', V('il croato') + ' Kroatisch', V('l’arabo') + ' Arabisch']
      ])}
      <p>Was du magst, sagst du mit ${V('Mi piace')}: ${V('Mi piace la pizza.')} Was du nicht magst: ${V('Non mi piace il calcio.')} Die Frage an dein Gegenüber: ${V('Ti piace la musica?')}</p>` },
    { h: 'Die Farben', html: `
      ${tab(['Italienisch', 'Deutsch', 'Italienisch', 'Deutsch'], [
        [V('rosso'), 'rot', V('nero'), 'schwarz'], [V('blu'), 'blau', V('bianco'), 'weiß'], [V('azzurro'), 'hellblau', V('grigio'), 'grau'],
        [V('verde'), 'grün', V('marrone'), 'braun'], [V('giallo'), 'gelb', V('rosa'), 'rosa'], [V('arancione'), 'orange', V('viola'), 'violett']
      ])}
      <p>${V('Qual è il tuo colore preferito?')} ${V('Il mio colore preferito è il verde.')}</p>` }
  ],
  merke: `<p>Alter mit <b>avere</b>: ${E('Ho sedici anni.')}</p><p>${E('Come stai?')} fragst du Freunde, ${E('Come sta?')} fragst du Erwachsene, die du siezt.</p><p>${E('sono')} = ich bin, ${E('sei')} = du bist (und auch die Zahl 6!), ${E('è')} = er, sie ist.</p>`,
  fehler: `<p>Falsch ist „Sono quindici anni“. Richtig: ${E('Ho quindici anni.')}</p><p>${E('Mi chiamo')} heißt „ich heiße“, darum nicht „Mi chiamo è Sara“, sondern einfach ${E('Mi chiamo Sara.')}</p><p>${E('è')} (ist) braucht den Akzent, ${E('e')} heißt „und“.</p>`,
  eltern: `<p>Hier geht es ums Kennenlernen: Name, Befinden, Alter, Kontakt, Sprachen, Vorlieben, Farben und Zahlen bis 20. Spielen Sie ein Interview: Sie lesen die Frage vor oder spielen sie ab, die andere Person antwortet in ganzen Sätzen.</p>`,
  karten: [
    ['Come ti chiami?', 'Wie heißt du?'], ['Mi chiamo Sara.', 'Ich heiße Sara.'], ['Come stai?', 'Wie geht es dir?'], ['Come sta?', 'Wie geht es Ihnen?'], ['Bene, grazie.', 'Gut, danke.'],
    ['così così', 'so lala / mittelmäßig'], ['benissimo', 'ausgezeichnet / sehr gut'], ['Piacere!', 'Freut mich!'], ['Quanti anni hai?', 'Wie alt bist du?'], ['Ho quindici anni.', 'Ich bin fünfzehn Jahre alt.'],
    ['il numero di telefono', 'die Telefonnummer'], ['la chiocciola', 'das At-Zeichen / die Schnecke'], ['il punto', 'der Punkt'], ['l’amico', 'der Freund'], ['l’amica', 'die Freundin'],
    ['Che lingue parli?', 'Welche Sprachen sprichst du?'], ['il tedesco', 'Deutsch'], ['l’inglese', 'Englisch'], ['l’italiano', 'Italienisch'], ['Mi piace la musica.', 'Ich mag Musik.'], ['Ti piace?', 'Gefällt es dir?'],
    ['rosso', 'rot'], ['blu', 'blau'], ['verde', 'grün'], ['giallo', 'gelb'], ['nero', 'schwarz'], ['bianco', 'weiß'], ['grigio', 'grau'], ['marrone', 'braun'], ['arancione', 'orange'],
    ['zero', 'null'], ['tre', 'drei'], ['cinque', 'fünf'], ['sette', 'sieben'], ['nove', 'neun'], ['dodici', 'zwölf'], ['quindici', 'fünfzehn'], ['diciassette', 'siebzehn'], ['venti', 'zwanzig']
  ],
  pool: [
    A('Wie fragst du eine Gleichaltrige nach dem Namen?', ['Come ti chiami?', 'Come si chiama?', 'Come stai?', 'Chi sono?'], 0, 'ti chiami = du heißt. Si chiama wäre höflich oder „er/sie heißt“.'),
    A('Jemand fragt „Come stai?“. Welche Antwort passt?', ['Bene, grazie, e tu?', 'Ho sedici anni.', 'Mi chiamo Anna.', 'Sono di Linz.'], 0, 'Come stai? fragt nach dem Befinden.'),
    A('Wie sagst du „Ich bin 15“?', ['Ho quindici anni.', 'Sono quindici anni.', 'Sono quindici.', 'Ho cinquanta anni.'], 0, 'Alter mit avere: ho … anni.'),
    A('Welche Zahl ist „diciotto“?', ['18', '17', '19', '8'], 0, 'dici-otto = 18.'),
    A('Welche Zahl ist „quattordici“?', ['14', '4', '40', '15'], 0, 'quattordici = 14.'),
    A('Was heißt „chiocciola“ in einer Mailadresse?', ['@', 'Punkt', 'Bindestrich', 'Unterstrich'], 0, 'chiocciola = Schnecke = @.'),
    A('Du fragst deine Italienischlehrerin, wie es ihr geht.', ['Come sta?', 'Come stai?', 'Come ti chiami?', 'Come si scrive?'], 0, 'Höflich: Come sta?'),
    A('Was bedeutet „Così così“?', ['nicht besonders, so lala', 'sehr gut, danke', 'so ist es', 'bis dann'], 0, 'così così = so lala.'),
    A('Welche Farbe ist „giallo“?', ['gelb', 'grün', 'grau', 'weiß'], 0, 'giallo = gelb (klingt wie „dschallo“).'),
    A('„Non mi piace il calcio“ heißt …', ['Ich mag Fußball nicht.', 'Ich mag Fußball.', 'Ich spiele nie Fußball.', 'Magst du Fußball?'], 0, 'non mi piace = gefällt mir nicht.'),
    A('Welche Frage passt zur Antwort „Parlo tedesco e inglese.“?', ['Che lingue parli?', 'Di che colore è?', 'Quanti anni hai?', 'Come ti chiami?'], 0, 'lingue = Sprachen.'),
    L('Mi ___ Marco.', ['chiamo'], 'Mi chiamo = ich heiße.'),
    L('Quanti anni ___?', ['hai'], 'du hast = tu hai.', 'Ergänze die Frage an eine Freundin.'),
    L('Io ___ quattordici anni.', ['ho'], 'ich habe = io ho (h ist stumm).'),
    L('Lui ___ Davide.', ['è'], 'er ist = lui è, mit Akzent.'),
    L('Sara è ___ amica di Marco.', ['un’', 'un\'', 'una'], 'Vor Vokal wird una zu un’.', 'Ergänze: eine Freundin.'),
    L('cinque + sette = ___', ['dodici'], '5 + 7 = 12.', 'Schreib das Ergebnis als italienisches Wort.'),
    L('venti − quattro = ___', ['sedici'], '20 − 4 = 16.', 'Schreib das Ergebnis als italienisches Wort.'),
    Z('Frage oder Antwort?', ['Frage', 'Antwort'], [['Come stai?', 0], ['Benissimo!', 1], ['Quanti anni hai?', 0], ['Mi chiamo Luca.', 1], ['Che lingue parli?', 0], ['Parlo inglese.', 1]], 'Fragen haben ein Fragezeichen und oft ein Fragewort.'),
    Z('Farbe oder Zahl?', ['Farbe', 'Zahl'], [['rosso', 0], ['tredici', 1], ['bianco', 0], ['otto', 1], ['viola', 0], ['nove', 1]], 'rosso, bianco, viola sind Farben.'),
    K('Klicke alle Zahlen an.', '*sette* ciao nero *due* mi *undici* blu', 'sette, due und undici sind Zahlen.'),
    K('Klicke alle Sprachen an.', '*tedesco* verde *inglese* piacere *croato* venti', 'tedesco, inglese und croato sind Sprachen.'),
    S('Ordne zu einem Satz.', ['Ciao,', 'io', 'sono', 'Elena.'], 'Ciao, io sono Elena.', true),
    S('Ordne zu einer Frage.', ['Qual', 'è', 'il', 'tuo', 'numero', 'di', 'telefono?'], 'Qual è il tuo numero di telefono?', true),
    S('Ordne die Zahlen von klein nach groß.', ['tre', 'otto', 'tredici', 'diciannove', 'venti'], '3, 8, 13, 19, 20.'),
    H('Mi chiamo Giulia e ho sedici anni.', 'Wie alt ist Giulia?', ['16', '6', '17', '12'], 0, 'sedici = 16.'),
    H('Il mio colore preferito è il verde.', 'Welche Farbe mag die Person am liebsten?', ['Grün', 'Gelb', 'Rot', 'Blau'], 0, 'verde = grün.'),
    H('Il mio numero è tre, quattro, sette, zero, nove.', 'Welche Nummer hörst du?', ['34709', '34706', '24709', '34790'], 0, 'tre quattro sette zero nove.'),
    D('Come ti chiami?', ['Come ti chiami?'], 'Wie heißt du?'),
    D('Ho quindici anni.', ['Ho quindici anni.'], 'Ich bin 15. ho mit stummem h.'),
    D('Mi piace la pizza.', ['Mi piace la pizza.'], 'Ich mag Pizza.'),
    HV('Zwei lernen sich in der Schule kennen.', [['A', 'Ciao! Io sono Marco. E tu, come ti chiami?'], ['B', 'Mi chiamo Lisa. Piacere!'], ['A', 'Piacere! Quanti anni hai?'], ['B', 'Ho quindici anni. E tu?'], ['A', 'Io ho sedici anni. Parli italiano?'], ['B', 'Un po’. Parlo tedesco e inglese.']],
      [['Wie alt ist Lisa?', ['15', '16', '14'], 0], ['Wie alt ist Marco?', ['16', '15', '17'], 0], ['Welche Sprachen spricht Lisa gut?', ['Deutsch und Englisch', 'nur Italienisch', 'Französisch und Deutsch'], 0]],
      'Lisa ist 15, Marco 16. Italienisch kann sie „un po’“, also ein bisschen.')
  ]
});
