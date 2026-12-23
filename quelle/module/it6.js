/* it6: Freizeit: Hobbys, Verabredungen, Interview */
Object.assign(THEMEN.find(t => t.id === 'it6'), {
  inhalt: [
    { h: 'Freizeit und Hobbys', html: `
      <p>${V('Che cosa fai nel tempo libero?')} (Was machst du in der Freizeit?)</p>
      ${tab(['mit fare', 'mit giocare a', 'weitere'], [
        [V('fare sport'), V('giocare a calcio'), V('ballare')],
        [V('fare nuoto') + ' Schwimmen', V('giocare a pallavolo') + ' Volleyball', V('leggere')],
        [V('fare foto'), V('giocare a tennis'), V('disegnare') + ' zeichnen'],
        [V('fare una passeggiata') + ' spazieren', V('giocare a carte'), V('andare in bici')],
        [V('fare un giro') + ' eine Runde drehen', V('giocare ai videogiochi'), V('guardare una serie')]
      ])}
      <p>Merke: ${E('giocare')} für Spiel und Sport, ${E('suonare')} für Instrumente, ${E('recitare')} fürs Theaterspielen.</p>` },
    { h: 'piacere: was mir gefällt', html: `
      <p>${E('piacere')} dreht den Satz um: Das, was gefällt, ist das Subjekt. ${V('Mi piace il calcio.')} (Fußball gefällt mir.) ${V('Mi piacciono i film italiani.')}</p>
      ${tab(['Person', 'betont', 'unbetont'], [
        ['mir', V('a me'), V('mi')], ['dir', V('a te'), V('ti')], ['ihm', V('a lui'), V('gli')], ['ihr', V('a lei'), V('le')],
        ['uns', V('a noi'), V('ci')], ['euch', V('a voi'), V('vi')], ['ihnen', V('a loro'), V('gli')]
      ])}
      <p>Wenn du vergleichst: ${V('A me piace ballare. E a te?')} ${V('Anche a me!')} (Mir auch.) ${V('A me no.')} (Mir nicht.) Bei einem verneinten Satz: ${V('Neanche a me.')} (Mir auch nicht.) Mit Namen: ${V('A Marco piacciono i fumetti.')}</p>` },
    { h: 'Die doppelte Verneinung', html: `
      <p>Im Italienischen braucht es vor dem Verb ${E('non')} und dahinter noch ein Verneinungswort. Im Deutschen wäre das „doppelt“, im Italienischen ist es richtig.</p>
      ${tab(['Muster', 'Beispiel', 'Deutsch'], [
        [E('non … niente'), V('Non faccio niente.'), 'Ich mache nichts.'],
        [E('non … mai'), V('Non vado mai in discoteca.'), 'Ich gehe nie in die Disco.'],
        [E('non … per niente'), V('Il calcio non mi piace per niente.'), 'Fußball gefällt mir überhaupt nicht.']
      ])}` },
    { h: 'andare, uscire und wie oft', html: `
      ${tab(['', 'andare (gehen, fahren)', 'uscire (ausgehen)'], [
        ['io', V('vado'), V('esco')], ['tu', V('vai'), V('esci')], ['lui / lei', V('va'), V('esce')],
        ['noi', V('andiamo'), V('usciamo')], ['voi', V('andate'), V('uscite')], ['loro', V('vanno'), V('escono')]
      ])}
      <p>${V('andare al cinema')}, ${V('andare a ballare')}, ${V('andare in palestra')}, ${V('andare in piscina')}, ${V('uscire con gli amici')}.</p>
      ${tab(['Häufigkeit', 'Deutsch'], [
        [V('sempre'), 'immer'], [V('spesso'), 'oft'], [V('di solito'), 'normalerweise'], [V('qualche volta'), 'manchmal'],
        [V('ogni tanto'), 'ab und zu'], [V('raramente'), 'selten'], [V('mai') + ' (mit non)', 'nie'],
        [V('due volte alla settimana'), 'zweimal pro Woche']
      ])}` },
    { h: 'Verabreden: vorschlagen, zusagen, absagen', html: `
      ${tab(['Vorschlagen', 'Zusagen', 'Absagen'], [
        [V('Che ne dici di andare al cinema?'), V('Volentieri!'), V('Mi dispiace, non posso.')],
        [V('Ti va di uscire stasera?'), V('Certo, perché no?'), V('Purtroppo ho da studiare.')],
        [V('Hai voglia di ballare?'), V('Che bella idea!'), V('Magari un’altra volta.')],
        [V('Andiamo al parco?'), V('D’accordo!'), V('No, sono stanco.')]
      ])}
      <p>Uhrzeit und Treffpunkt: ${V('Ci vediamo alle sei davanti al cinema.')} (Wir treffen uns um sechs vor dem Kino.)</p>` },
    { h: 'Sprechen: ein Interview über Hobbys', html: `
      ${ul([V('Che cosa fai dopo la scuola?'), V('Quante volte alla settimana fai sport?'), V('Con chi esci?'), V('Che musica ascolti?'), V('Che cosa non ti piace per niente?')])}
      <p>Ein Interview beginnt mit ${V('Posso farti qualche domanda?')} (Darf ich dir ein paar Fragen stellen?) und endet mit ${V('Grazie per l’intervista!')}</p>` }
  ],
  merke: `<p>${E('mi piace')} + Einzahl/Infinitiv, ${E('mi piacciono')} + Mehrzahl.</p><p>${E('non … niente / mai / per niente')}.</p><p>${E('andare a')} + Infinitiv: ${E('vado a ballare')}.</p>`,
  fehler: `<p>„Io piaccio il calcio“ heißt: Ich gefalle dem Fußball. Richtig: ${E('Mi piace il calcio.')}</p><p>„Faccio niente“ ist unvollständig: ${E('Non faccio niente.')}</p><p>„Gioco la chitarra“ ist falsch: ${E('Suono la chitarra.')}</p>`,
  eltern: `<p>Machen Sie eine Verabredung: Sie schlagen etwas vor, die lernende Person sagt einmal zu und einmal höflich ab. Fragen Sie auch „Quante volte alla settimana?“.</p>`,
  karten: [
    ['il tempo libero', 'die Freizeit'], ['il passatempo', 'das Hobby'], ['ballare', 'tanzen'], ['disegnare', 'zeichnen'], ['cantare', 'singen'], ['nuotare', 'schwimmen'], ['il calcio', 'der Fußball'], ['la pallavolo', 'der Volleyball'], ['il videogioco', 'das Videospiel'], ['il cinema', 'das Kino'],
    ['andare a ballare', 'tanzen gehen'], ['uscire con gli amici', 'mit Freunden ausgehen'], ['sempre', 'immer'], ['spesso', 'oft'], ['di solito', 'normalerweise'], ['qualche volta', 'manchmal'], ['raramente', 'selten'], ['mai', 'nie'], ['niente', 'nichts'], ['per niente', 'überhaupt nicht'],
    ['una volta alla settimana', 'einmal pro Woche'], ['Ti va di uscire?', 'Hast du Lust auszugehen?'], ['Che ne dici?', 'Was hältst du davon?'], ['Volentieri!', 'Gern!'], ['Mi dispiace.', 'Es tut mir leid.'], ['Non posso.', 'Ich kann nicht.'], ['Magari un’altra volta.', 'Vielleicht ein anderes Mal.'], ['D’accordo!', 'Einverstanden!'], ['Ci vediamo alle sei.', 'Wir sehen uns um sechs.'],
    ['stasera', 'heute Abend'], ['purtroppo', 'leider'], ['davanti a', 'vor'], ['l’intervista', 'das Interview'], ['A me no.', 'Mir nicht.'], ['Anche a me.', 'Mir auch.']
  ],
  pool: [
    A('„Posso ___ una domanda?“', ['farti', 'fa', 'faccio', 'ti fare'], 0, 'Infinitiv mit angehängtem Pronomen.'),
    HV('Ein Interview für die Schülerzeitung.', [['A', 'Posso farti qualche domanda? Che cosa fai nel tempo libero?'], ['B', 'Disegno fumetti e vado in piscina due volte alla settimana.'], ['A', 'Che musica ascolti?'], ['B', 'Un po’ di tutto, ma il jazz non mi piace per niente.'], ['A', 'Grazie per l’intervista!']],
      [['Was zeichnet die Person?', ['Comics', 'Tiere', 'Häuser'], 0], ['Wie oft geht sie ins Schwimmbad?', ['zweimal pro Woche', 'einmal pro Woche', 'jeden Tag'], 0], ['Welche Musik mag sie nicht?', ['Jazz', 'Rock', 'Klassik'], 0]],
      'due volte alla settimana = zweimal pro Woche, non … per niente = überhaupt nicht.'),
    A('„A me ___ i fumetti.“', ['piacciono', 'piace', 'piaccio', 'piacete'], 0, 'fumetti ist Mehrzahl.'),
    A('„Ti ___ ballare?“', ['piace', 'piacciono', 'piaci', 'piacciamo'], 0, 'Infinitiv: piace.'),
    A('Wie sagst du „Ich mache nie Sport“?', ['Non faccio mai sport.', 'Faccio mai sport.', 'Mai faccio non sport.', 'Non mai faccio sport.'], 0, 'non vor dem Verb, mai danach.'),
    A('Was heißt „Non mangio niente“?', ['Ich esse nichts.', 'Ich esse nie.', 'Ich esse nicht gern.', 'Ich esse alles.'], 0, 'niente = nichts.'),
    A('„Che ne dici di andare al cinema?“ ist …', ['ein Vorschlag', 'eine Absage', 'eine Zusage', 'eine Frage nach dem Preis'], 0, 'Che ne dici di …? = Was hältst du davon, …?'),
    A('Wie sagst du höflich ab?', ['Mi dispiace, non posso.', 'Volentieri!', 'Che bella idea, grazie!', 'D’accordo!'], 0, 'mi dispiace = es tut mir leid.'),
    A('Welche Form? „Il sabato io ___ con gli amici.“', ['esco', 'uscio', 'esci', 'usco'], 0, 'uscire: esco, esci, esce.'),
    A('Welche Form? „Loro ___ in piscina.“', ['vanno', 'vano', 'andano', 'vate'], 0, 'andare: loro vanno.'),
    A('„Suono“ oder „gioco“? „___ il violino.“', ['Suono', 'Gioco', 'Recito', 'Faccio'], 0, 'Instrumente: suonare.'),
    A('Was heißt „due volte al mese“?', ['zweimal im Monat', 'zwei Monate lang', 'jeden zweiten Tag', 'zweimal pro Woche'], 0, 'volta = Mal, mese = Monat.'),
    A('A: „Non mi piace il tennis.“ B findet das auch:', ['Neanche a me.', 'Anche a me.', 'A me sì.', 'Io anche.'], 0, 'Zustimmung zu einer Verneinung: neanche a me.'),
    L('Noi ___ (andare) al parco.', ['andiamo'], 'noi andiamo.'),
    L('Voi ___ (uscire) stasera?', ['uscite'], 'voi uscite, ohne e-.'),
    L('Tu ___ (andare) spesso a ballare?', ['vai'], 'tu vai.'),
    L('Non faccio ___ (nichts) nel weekend.', ['niente'], 'non … niente.'),
    L('Mi ___ (piacere) le serie italiane.', ['piacciono'], 'le serie = Mehrzahl.'),
    L('Ti va ___ uscire?', ['di'], 'Ti va di + Infinitiv.'),
    L('Vado ___ ballare.', ['a'], 'andare a + Infinitiv.'),
    L('Purtroppo non ___ (potere, io) venire.', ['posso'], 'io posso.'),
    Z('Zusagen oder absagen?', ['zusagen', 'absagen'], [['Volentieri!', 0], ['Non posso.', 1], ['Che bella idea!', 0], ['Magari un’altra volta.', 1], ['D’accordo!', 0], ['Mi dispiace.', 1]], 'volentieri, che bella idea, d’accordo = Ja.'),
    Z('piace oder piacciono?', ['piace', 'piacciono'], [['il cinema', 0], ['i concerti', 1], ['cantare', 0], ['le foto', 1], ['la musica pop', 0], ['i videogiochi', 1]], 'Einzahl oder Infinitiv: piace.'),
    Z('oft oder selten?', ['oft / immer', 'selten / nie'], [['sempre', 0], ['mai', 1], ['spesso', 0], ['raramente', 1]], 'sempre, spesso = häufig.'),
    K('Klicke alle Wörter der Häufigkeit an.', '*spesso* cinema *sempre* calcio *raramente* parco *mai*', 'spesso, sempre, raramente, mai.'),
    K('Klicke alle Verbformen von „uscire“ an.', '*esco* esame *usciamo* esatto *escono* *esci*', 'esco, usciamo, escono, esci.'),
    S('Ordne zu einem Satz.', ['Non', 'vado', 'mai', 'allo', 'stadio.'], 'Non vado mai allo stadio.', true),
    S('Ordne von immer zu nie.', ['sempre', 'spesso', 'qualche volta', 'raramente', 'mai'], 'immer, oft, manchmal, selten, nie.'),
    H('Faccio nuoto due volte alla settimana.', 'Wie oft schwimmt die Person?', ['zweimal pro Woche', 'jeden Tag', 'zweimal im Monat', 'nie'], 0, 'due volte alla settimana.'),
    H('Mi dispiace, stasera non posso, devo studiare.', 'Was sagt die Person?', ['Sie sagt ab, weil sie lernen muss.', 'Sie sagt zu.', 'Sie schlägt ein anderes Treffen vor.', 'Sie kommt später.'], 0, 'non posso = ich kann nicht, devo studiare = ich muss lernen.'),
    H('A Luca non piace per niente ballare.', 'Was stimmt?', ['Luca mag Tanzen überhaupt nicht.', 'Luca tanzt sehr gern.', 'Luca tanzt nie mit seiner Lisa.', 'Luca mag nur Tanzmusik.'], 0, 'non … per niente = überhaupt nicht.'),
    D('Ti va di andare al cinema?', ['Ti va di andare al cinema?'], 'Hast du Lust, ins Kino zu gehen?'),
    D('Non faccio niente.', ['Non faccio niente.'], 'Ich mache nichts.'),
    D('Ci vediamo alle cinque.', ['Ci vediamo alle cinque.'], 'Wir sehen uns um fünf.'),
    HV('Zwei verabreden sich.', [['A', 'Ciao Sofia! Che ne dici di andare a ballare sabato?'], ['B', 'Mi dispiace, sabato non posso. Vado da mia nonna.'], ['A', 'E venerdì sera?'], ['B', 'Venerdì va bene! A che ora?'], ['A', 'Alle otto davanti alla scuola.'], ['B', 'Perfetto, a venerdì!']],
      [['Warum kann Sofia am Samstag nicht?', ['Sie besucht ihre Oma.', 'Sie muss lernen.', 'Sie mag nicht tanzen.'], 0], ['Wann treffen sie sich?', ['Freitag um 20 Uhr', 'Freitag um 18 Uhr', 'Samstag um 20 Uhr'], 0], ['Wo treffen sie sich?', ['vor der Schule', 'vor dem Kino', 'bei Sofia'], 0]],
      'venerdì alle otto = Freitag um 20 Uhr, davanti alla scuola = vor der Schule.')
  ]
});
