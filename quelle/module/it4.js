/* it4: Schulalltag: Räume, Fächer, Uhrzeit */
Object.assign(THEMEN.find(t => t.id === 'it4'), {
  inhalt: [
    { h: 'Räume, Fächer und Menschen', html: `
      <p>In Italien besucht man nach der Mittelschule (${V('la scuola media')}) eine Oberstufe, etwa ein ${V('liceo')} oder ein ${V('istituto tecnico')}.</p>
      ${tab(['Le stanze', 'Le materie', 'Le persone'], [
        [V('l’aula') + ' Klassenzimmer', V('la matematica'), V('il professore') + ' Lehrer'],
        [V('la palestra') + ' Turnsaal', V('l’italiano') + ', ' + V('l’inglese'), V('la professoressa') + ' Lehrerin'],
        [V('la biblioteca') + ' Bibliothek', V('il tedesco') + ' Deutsch', V('il preside') + ' Direktor'],
        [V('la mensa') + ' Kantine', V('la storia') + ' Geschichte', V('la preside') + ' Direktorin'],
        [V('il laboratorio') + ' Labor', V('la biologia') + ', ' + V('la chimica'), V('il segretario') + ' Sekretär'],
        [V('il cortile') + ' Hof', V('l’informatica'), V('il bidello') + ' Schulwart'],
        [V('la segreteria') + ' Sekretariat', V('l’arte') + ', ' + V('la musica'), V('lo studente') + ' Schüler'],
        [V('il bagno') + ' WC', V('l’educazione fisica') + ' Turnen', V('la studentessa') + ' Schülerin']
      ])}
      <p>${V('Qual è la tua materia preferita?')} ${V('La mia materia preferita è la storia.')}</p>` },
    { h: 'Die Schulsachen', html: `
      ${tab(['', '', ''], [
        [V('lo zaino') + ' Schultasche', V('il libro') + ' Buch', V('il quaderno') + ' Heft'],
        [V('la penna') + ' Kuli', V('la matita') + ' Bleistift', V('la gomma') + ' Radiergummi'],
        [V('l’astuccio') + ' Federpennal', V('il righello') + ' Lineal', V('le forbici') + ' Schere'],
        [V('la colla') + ' Kleber', V('il diario') + ' Aufgabenheft', V('il temperino') + ' Spitzer']
      ])}
      <p>${E('le forbici')} steht immer in der Mehrzahl, wie im Deutschen „die Ferien“.</p>` },
    { h: 'C’è und ci sono', html: `
      <p>Um zu sagen, was es irgendwo gibt, brauchst du ${V('c’è')} (es gibt eines) und ${V('ci sono')} (es gibt mehrere).</p>
      <p>${V('Nella mia scuola c’è una biblioteca.')} ${V('In classe ci sono venti banchi.')} ${V('C’è la palestra?')} Verneint: ${V('Non c’è la mensa.')}</p>` },
    { h: 'Uhrzeit und Wochentage', html: `
      <p>Frage: ${V('Che ora è?')} oder ${V('Che ore sono?')} Nur bei ein Uhr, Mittag und Mitternacht nimmst du ${E('è')}, sonst ${E('sono le')}.</p>
      ${tab(['Uhr', 'Italienisch'], [
        ['1:00', V('È l’una.')], ['3:00', V('Sono le tre.')], ['3:15', V('Sono le tre e un quarto.')], ['3:30', V('Sono le tre e mezza.')],
        ['3:45', V('Sono le quattro meno un quarto.')], ['3:50', V('Sono le quattro meno dieci.')], ['12:00', V('È mezzogiorno.')], ['0:00', V('È mezzanotte.')]
      ])}
      <p>„Um wie viel Uhr?“ heißt ${V('A che ora?')}: ${V('La lezione comincia alle otto.')} (${E('a + le = alle')}, ${E('all’una')}, ${E('a mezzogiorno')}.)</p>
      <p>Die Tage: ${V('lunedì')}, ${V('martedì')}, ${V('mercoledì')}, ${V('giovedì')}, ${V('venerdì')}, ${V('sabato')}, ${V('domenica')}. ${V('Il lunedì ho matematica.')} heißt „montags“ (jede Woche), ${V('Lunedì ho un test.')} heißt „am Montag“.</p>` },
    { h: 'Verben auf -ire: aprire und finire', html: `
      <p>Bei den Verben auf ${E('-ire')} gibt es zwei Gruppen. Die einen (${V('aprire')}, ${V('dormire')}, ${V('partire')}) gehen normal, die anderen (${V('finire')}, ${V('preferire')}, ${V('capire')}) schieben in vier Personen <b>-isc-</b> ein.</p>
      ${tab(['', 'aprire', 'finire', 'cominciare'], [
        ['io', V('apro'), V('finisco'), V('comincio')], ['tu', V('apri'), V('finisci'), V('cominci')], ['lui / lei', V('apre'), V('finisce'), V('comincia')],
        ['noi', V('apriamo'), V('finiamo'), V('cominciamo')], ['voi', V('aprite'), V('finite'), V('cominciate')], ['loro', V('aprono'), V('finiscono'), V('cominciano')]
      ])}
      <p>Merkhilfe: <b>noi und voi</b> bekommen nie das -isc-. Achte auf die Aussprache: ${V('finisco')} mit „sk“, ${V('finisce')} mit „sch“.</p>` },
    { h: 'Die Präpositionen a, di, in, su', html: `
      ${tab(['Präposition', 'Bedeutung', 'Beispiel'], [
        [E('a'), 'in (Stadt), um (Uhrzeit), zu', V('Abito a Linz.') + ' ' + V('a scuola')],
        [E('di'), 'von, aus (Herkunft mit essere)', V('il libro di Marco') + ' ' + V('Sono di Graz.')],
        [E('in'), 'in (Land, viele Räume)', V('in Austria') + ' ' + V('in biblioteca') + ' ' + V('in palestra')],
        [E('su'), 'auf, über', V('su Internet') + ' ' + V('un libro su Roma')]
      ])}
      <p>Wiederholung Mehrzahl: ${E('il banco → i banchi')}, ${E('lo zaino → gli zaini')}, ${E('la penna → le penne')}, ${E('l’aula → le aule')}.</p>` }
  ],
  merke: `<p>${E('c’è')} + Einzahl, ${E('ci sono')} + Mehrzahl.</p><p>Uhr: ${E('È l’una')}, sonst ${E('Sono le …')}.</p><p>-isc- bei finire, preferire, capire, außer bei noi und voi.</p>`,
  fehler: `<p>„Sono le una“ ist falsch: ${E('È l’una.')}</p><p>„Io capo“ gibt es nicht: ${E('Io capisco.')}</p><p>„Abito in Linz“ sagt man nicht: bei Städten ${E('a')}, bei Ländern ${E('in')}.</p>`,
  eltern: `<p>Zeigen Sie auf Uhrzeiten an einer Uhr und fragen Sie „Che ora è?“. Lassen Sie den Stundenplan beschreiben: „Il lunedì ho …“ und „C’è / ci sono“ über das eigene Schulhaus.</p>`,
  karten: [
    ['l’aula', 'das Klassenzimmer'], ['la palestra', 'der Turnsaal'], ['la mensa', 'die Kantine'], ['il cortile', 'der Schulhof'], ['la segreteria', 'das Sekretariat'],
    ['la materia', 'das Unterrichtsfach'], ['la storia', 'die Geschichte'], ['l’educazione fisica', 'Turnen / Sport'], ['il professore', 'der Lehrer'], ['la professoressa', 'die Lehrerin'], ['il bidello', 'der Schulwart'],
    ['lo zaino', 'die Schultasche / der Rucksack'], ['il quaderno', 'das Heft'], ['la penna', 'der Kuli'], ['la matita', 'der Bleistift'], ['la gomma', 'der Radiergummi'], ['l’astuccio', 'das Federpennal'], ['il righello', 'das Lineal'], ['le forbici', 'die Schere'],
    ['Che ora è?', 'Wie spät ist es?'], ['A che ora?', 'Um wie viel Uhr?'], ['mezzogiorno', 'Mittag'], ['mezzanotte', 'Mitternacht'], ['e mezza', 'halb (nach der Stunde)'], ['un quarto', 'eine Viertelstunde'],
    ['lunedì', 'Montag'], ['mercoledì', 'Mittwoch'], ['giovedì', 'Donnerstag'], ['venerdì', 'Freitag'], ['domenica', 'Sonntag'],
    ['cominciare', 'beginnen'], ['finire', 'enden / beenden'], ['capire', 'verstehen'], ['preferire', 'lieber mögen / vorziehen'], ['aprire', 'öffnen']
  ],
  pool: [
    A('Du fragst nach der Uhrzeit.', ['Che ora è?', 'Che giorno è?', 'Quanto costa?', 'A che ora?'], 0, 'Che ora è? = Wie spät ist es?'),
    A('Es ist 13:00 Uhr. Was sagst du?', ['È l’una.', 'Sono le una.', 'È le tredici.', 'Sono l’una.'], 0, 'Ein Uhr steht in der Einzahl: È l’una.'),
    A('Was bedeutet „Sono le cinque meno un quarto“?', ['4:45', '5:15', '5:45', '4:15'], 0, 'meno = weniger: eine Viertelstunde vor fünf.'),
    A('Was bedeutet „le otto e mezza“?', ['8:30', '7:30', '8:15', '8:45'], 0, 'e mezza = und eine halbe: 8:30. Deutsch „halb neun“!'),
    A('„Nella mia scuola ___ due palestre.“', ['ci sono', 'c’è', 'sono ci', 'è'], 0, 'Mehrzahl: ci sono.'),
    A('„In classe ___ una lavagna.“', ['c’è', 'ci sono', 'ha', 'sta'], 0, 'Einzahl: c’è.'),
    A('Welche Form ist richtig? „Voi ___ la domanda?“', ['capite', 'capiscete', 'capisco', 'capiono'], 0, 'voi ohne -isc-.'),
    A('Welche Form ist richtig? „Loro ___ alle due.“', ['finiscono', 'finono', 'finiscano', 'finite'], 0, 'loro: -iscono.'),
    A('„Abito ___ Salisburgo.“', ['a', 'in', 'di', 'su'], 0, 'Bei Städten: a.'),
    A('„Il libro ___ Sara è nuovo.“', ['di', 'a', 'su', 'in'], 0, 'Besitz: di.'),
    A('Was heißt „lo zaino“?', ['die Schultasche', 'die Schere', 'das Heft', 'der Spitzer'], 0, 'zaino = Rucksack, Schultasche.'),
    A('Wann ist „il martedì“?', ['jeden Dienstag', 'nur diesen Dienstag', 'jeden Mittwoch', 'letzten Dienstag'], 0, 'Mit Artikel: regelmäßig.'),
    L('La lezione comincia ___ otto.', ['alle'], 'a + le = alle.', 'Ergänze „um“.'),
    L('Io ___ (capire) l’italiano.', ['capisco'], 'io: -isco.'),
    L('Tu ___ (preferire) la matematica o la storia?', ['preferisci'], 'tu: -isci.'),
    L('Noi ___ (finire) a mezzogiorno.', ['finiamo'], 'noi ohne -isc-.'),
    L('Marco ___ (aprire) la finestra.', ['apre'], 'aprire ohne -isc-: apre.'),
    L('Sono le sette meno un ___.', ['quarto'], 'un quarto = eine Viertelstunde.', 'Ergänze: 6:45.'),
    L('In palestra ci ___ dieci palloni.', ['sono'], 'ci sono + Mehrzahl.'),
    Z('c’è oder ci sono?', ['c’è', 'ci sono'], [['una biblioteca', 0], ['tre laboratori', 1], ['il bidello', 0], ['molti studenti', 1], ['un cortile', 0], ['due bagni', 1]], 'Einzahl c’è, Mehrzahl ci sono.'),
    Z('Mit oder ohne -isc-?', ['mit -isc- (io)', 'ohne -isc-'], [['finire', 0], ['aprire', 1], ['capire', 0], ['dormire', 1], ['preferire', 0], ['partire', 1]], 'finisco, capisco, preferisco; apro, dormo, parto.'),
    Z('Raum, Fach oder Schulsache?', ['stanza', 'materia', 'cosa'], [['la palestra', 0], ['la chimica', 1], ['il righello', 2], ['la mensa', 0], ['l’arte', 1], ['la colla', 2]], 'stanza = Raum, materia = Fach.'),
    K('Klicke alle Wochentage an.', '*lunedì* lezione *sabato* materia *giovedì* mezzogiorno *domenica*', 'lunedì, sabato, giovedì, domenica.'),
    K('Klicke alle Verbformen mit -isc- an.', '*capisco* apro *finisce* dormono *preferiscono* partiamo', 'capisco, finisce, preferiscono.'),
    S('Ordne zu einem Satz.', ['Nella', 'mia', 'classe', 'ci', 'sono', 'venti', 'studenti.'], 'Nella mia classe ci sono venti studenti.', true),
    S('Ordne die Uhrzeiten vom Morgen an.', ['Sono le sette e un quarto.', 'Sono le otto meno un quarto.', 'Sono le otto e mezza.', 'È mezzogiorno.', 'È l’una e mezza.'], '7:15, 7:45, 8:30, 12:00, 13:30.', false),
    H('La lezione di italiano comincia alle nove e un quarto.', 'Wann beginnt Italienisch?', ['9:15', '8:45', '9:30', '10:15'], 0, 'alle nove e un quarto = 9:15.'),
    H('Il mercoledì abbiamo educazione fisica.', 'Wann ist Turnen?', ['jeden Mittwoch', 'jeden Montag', 'jeden Freitag', 'jeden Donnerstag'], 0, 'mercoledì = Mittwoch.'),
    H('Nel mio zaino ci sono due quaderni e una penna.', 'Was ist in der Schultasche?', ['zwei Hefte und ein Kuli', 'ein Heft und zwei Kulis', 'zwei Bücher und ein Kuli', 'zwei Hefte und ein Bleistift'], 0, 'quaderno = Heft.'),
    D('Che ore sono?', ['Che ore sono?'], 'Wie spät ist es?'),
    D('Non capisco la domanda.', ['Non capisco la domanda.'], 'Ich verstehe die Frage nicht.'),
    D('Sono le quattro e mezza.', ['Sono le quattro e mezza.'], '4:30. quattro mit zwei t.'),
    HV('Ein Gespräch über den Stundenplan.', [['A', 'Che cosa abbiamo adesso?'], ['B', 'Abbiamo storia in aula dodici.'], ['A', 'E a che ora finiamo oggi?'], ['B', 'Alle due meno un quarto.'], ['A', 'Meno male! Poi vado in mensa, ho fame.']],
      [['Welches Fach kommt jetzt?', ['Geschichte', 'Italienisch', 'Turnen'], 0], ['Wann ist Schulschluss?', ['13:45', '14:15', '14:45'], 0], ['Wohin geht die erste Person danach?', ['in die Kantine', 'in die Bibliothek', 'nach Hause'], 0]],
      'alle due meno un quarto = eine Viertelstunde vor zwei.')
  ]
});
