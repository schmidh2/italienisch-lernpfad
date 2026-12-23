/* it8: Vom Aufstehen bis zum Schlafengehen */
Object.assign(THEMEN.find(t => t.id === 'it8'), {
  inhalt: [
    { h: 'Mein Tag', html: `
      ${tab(['Zeit', 'Tätigkeit', 'Deutsch'], [
        ['6:45', V('Mi sveglio.'), 'Ich wache auf.'], ['7:00', V('Mi alzo.'), 'Ich stehe auf.'], ['7:05', V('Faccio la doccia.'), 'Ich dusche.'],
        ['7:15', V('Mi vesto.'), 'Ich ziehe mich an.'], ['7:20', V('Faccio colazione.'), 'Ich frühstücke.'], ['7:30', V('Mi lavo i denti.'), 'Ich putze die Zähne.'],
        ['7:40', V('Vado a scuola.'), 'Ich gehe in die Schule.'], ['13:30', V('Pranzo.'), 'Ich esse zu Mittag.'], ['15:00', V('Faccio i compiti.'), 'Ich mache die Aufgaben.'],
        ['19:00', V('Ceno.'), 'Ich esse zu Abend.'], ['22:00', V('Vado a letto.'), 'Ich gehe ins Bett.'], ['22:30', V('Mi addormento.'), 'Ich schlafe ein.']
      ])}
      <p>Damit dein Text flüssig wird: ${V('prima')} (zuerst), ${V('poi')} (dann), ${V('dopo')} (danach), ${V('infine')} (zum Schluss). Tageszeiten: ${V('la mattina')}, ${V('il pomeriggio')}, ${V('la sera')}, ${V('la notte')}.</p>
      <p>${E('vado')} heißt „ich gehe“ und kommt von ${E('andare')}. Alle Formen lernst du im Kapitel über die Freizeit.</p>` },
    { h: 'Rückbezügliche Verben', html: `
      <p>Sie enden im Infinitiv auf ${E('-si')}. Vor dem Verb steht das passende Pronomen.</p>
      ${tab(['', 'alzarsi', 'vestirsi'], [
        ['io', V('mi alzo'), V('mi vesto')], ['tu', V('ti alzi'), V('ti vesti')], ['lui / lei', V('si alza'), V('si veste')],
        ['noi', V('ci alziamo'), V('ci vestiamo')], ['voi', V('vi alzate'), V('vi vestite')], ['loro', V('si alzano'), V('si vestono')]
      ])}
      <p>Verneinung: ${E('non')} steht vor dem Pronomen: ${V('Non mi alzo presto.')} Mit Infinitiv hängt das Pronomen hinten dran: ${V('Devo alzarmi alle sei.')} oder steht davor: ${V('Mi devo alzare alle sei.')}</p>
      <p>Bei Körperteilen nimmt man den Artikel, nicht „mein“: ${V('Mi lavo le mani.')} (Ich wasche mir die Hände.)</p>` },
    { h: 'dovere und potere', html: `
      ${tab(['', 'dovere (müssen)', 'potere (können, dürfen)'], [
        ['io', V('devo'), V('posso')], ['tu', V('devi'), V('puoi')], ['lui / lei', V('deve'), V('può')],
        ['noi', V('dobbiamo'), V('possiamo')], ['voi', V('dovete'), V('potete')], ['loro', V('devono'), V('possono')]
      ])}
      <p>Danach folgt der Infinitiv: ${V('Devo studiare.')} ${V('Posso uscire stasera?')} ${V('Non posso venire.')}</p>` },
    { h: 'Uhrzeit und Häufigkeit', html: `
      <p>${V('A che ora ti alzi?')} ${V('Mi alzo alle sette.')} ${V('Di solito')} und ${V('spesso')} zeigen, was regelmäßig geschieht. ${V('Verso le otto')} heißt „gegen acht“, ${V('dalle due alle quattro')} „von zwei bis vier“.</p>` },
    { h: 'Schreiben: ein Blogpost über deinen Tag', html: `
      <p>Ein Blogpost ist persönlich und direkt. So baust du ihn auf:</p>
      ${ul(['<b>Titel:</b> kurz und neugierig, z. B. ' + V('Il mio lunedì'),
        '<b>Begrüßung:</b> ' + V('Ciao a tutti!'),
        '<b>Hauptteil:</b> was du der Reihe nach machst, in der Ich-Form, mit Uhrzeiten',
        '<b>Frage an die Lesenden:</b> ' + V('E voi, che cosa fate?'),
        '<b>Schluss:</b> ' + V('A presto!')])}
      <p><b>Musterbeginn:</b> ${V('Ciao a tutti! Il lunedì mi alzo presto, ma non mi piace per niente.')}</p>` }
  ],
  merke: `<p>${E('mi, ti, si, ci, vi, si')} vor dem Verb.</p><p>${E('dovere')} und ${E('potere')} + Infinitiv.</p><p>${E('prima, poi, dopo, infine')}.</p>`,
  fehler: `<p>„Io alzo alle sette“ heißt: Ich hebe (etwas). Richtig: ${E('Mi alzo alle sette.')}</p><p>„Mi lavo le mie mani“: ${E('Mi lavo le mani.')}</p>`,
  eltern: `<p>Lassen Sie den Tagesablauf erzählen und fragen Sie dazwischen „A che ora?“. Achten Sie auf die kleinen Wörter mi, ti, si: Sie werden gern vergessen.</p>`,
  karten: [
    ['svegliarsi', 'aufwachen'], ['alzarsi', 'aufstehen'], ['lavarsi', 'sich waschen'], ['vestirsi', 'sich anziehen'], ['addormentarsi', 'einschlafen'], ['riposarsi', 'sich ausruhen'], ['divertirsi', 'sich unterhalten / Spaß haben'],
    ['fare la doccia', 'duschen'], ['fare colazione', 'frühstücken'], ['lavarsi i denti', 'sich die Zähne putzen'], ['fare i compiti', 'die Hausaufgaben machen'], ['andare a letto', 'ins Bett gehen'], ['pranzare', 'zu Mittag essen'], ['cenare', 'zu Abend essen'],
    ['la mattina', 'der Morgen / der Vormittag'], ['il pomeriggio', 'der Nachmittag'], ['la sera', 'der Abend'], ['la notte', 'die Nacht'], ['presto', 'früh'], ['tardi', 'spät'], ['prima', 'zuerst'], ['poi', 'dann'], ['dopo', 'danach'], ['infine', 'zum Schluss'],
    ['dovere', 'müssen'], ['potere', 'können / dürfen'], ['Posso uscire?', 'Darf ich ausgehen?'], ['Devo studiare.', 'Ich muss lernen.'], ['A che ora ti alzi?', 'Um wie viel Uhr stehst du auf?'], ['il fine settimana', 'das Wochenende'], ['verso le otto', 'gegen acht Uhr'], ['aiutare', 'helfen']
  ],
  pool: [
    S('Ordne die Teile eines Blogposts.', ['Il mio weekend', 'Ciao a tutti!', 'Il sabato faccio sport.', 'E voi, che cosa fate?', 'A presto!'], 'Titel, Gruß, Inhalt, Frage, Abschied.', false),
    A('„Io ___ alle sette.“', ['mi alzo', 'alzo', 'si alzo', 'mi alzi'], 0, 'rückbezüglich, 1. Person: mi alzo.'),
    A('„Loro ___ presto.“', ['si svegliano', 'si sveglia', 'ci svegliano', 'si svegliamo'], 0, 'loro: si + -ano.'),
    A('„Noi ___ venire.“ (können nicht)', ['non possiamo', 'non potiamo', 'non possiano', 'non posso'], 0, 'potere: possiamo.'),
    A('„Tu ___ studiare.“', ['devi', 'dovi', 'deve', 'devono'], 0, 'dovere: devo, devi, deve.'),
    A('Was heißt „Mi addormento“?', ['Ich schlafe ein.', 'Ich wache auf.', 'Ich ruhe mich aus.', 'Ich langweile mich.'], 0, 'addormentarsi = einschlafen.'),
    A('Wie sagst du „Ich wasche mir die Hände“?', ['Mi lavo le mani.', 'Lavo le mie mani.', 'Mi lavo le mie mani.', 'Si lavo le mani.'], 0, 'Körperteil mit Artikel.'),
    A('Was bedeutet „infine“?', ['zum Schluss', 'zuerst', 'dann', 'niemals'], 0, 'infine = schließlich.'),
    A('„Non ___ alzo presto la domenica.“', ['mi', 'me', 'io mi non', 'si'], 0, 'non vor mi.'),
    A('Welche Frage passt zur Antwort „Alle undici“?', ['A che ora vai a letto?', 'Quante ore dormi?', 'Che giorno è?', 'Quanto costa?'], 0, 'alle + Uhrzeit.'),
    A('Was heißt „verso le nove“?', ['gegen neun', 'nach neun', 'bis neun', 'seit neun'], 0, 'verso = gegen (ungefähr).'),
    L('Tu a che ora ___ (svegliarsi)?', ['ti svegli'], 'ti svegli.'),
    L('Marco ___ (vestirsi) in camera.', ['si veste'], 'si veste.'),
    L('Noi ___ (alzarsi) alle sei.', ['ci alziamo'], 'ci alziamo.'),
    L('Voi ___ (divertirsi) alla festa?', ['vi divertite'], 'vi divertite.'),
    L('Io ___ (dovere) andare.', ['devo'], 'io devo.'),
    L('Lui non ___ (potere) venire.', ['può'], 'lui può, mit Akzent.'),
    L('Voi ___ (potere) aprire la finestra?', ['potete'], 'voi potete.'),
    L('Faccio colazione e ___ vado a scuola.', ['poi', 'dopo'], 'poi / dopo = dann.'),
    L('Devo alzar___ alle sei.', ['mi'], 'bei „ich muss“: alzarmi.', 'Ergänze das Pronomen am Infinitiv.'),
    Z('Morgen oder Abend?', ['la mattina', 'la sera'], [['Mi sveglio.', 0], ['Vado a letto.', 1], ['Faccio colazione.', 0], ['Ceno.', 1], ['Mi addormento.', 1], ['Vado a scuola.', 0]], 'sveglio/colazione/scuola am Morgen.'),
    Z('Welches Pronomen?', ['mi', 'ti', 'si'], [['___ alzo', 0], ['___ lavi', 1], ['___ veste', 2], ['___ sveglio', 0], ['___ addormenti', 1], ['___ diverte', 2]], 'io mi, tu ti, lui/lei si.'),
    Z('dovere oder potere?', ['müssen', 'können/dürfen'], [['devo', 0], ['puoi', 1], ['dobbiamo', 0], ['possono', 1], ['deve', 0], ['posso', 1]], 'dev-/dobb- = müssen, pos-/puo- = können.'),
    K('Klicke alle rückbezüglichen Pronomen an.', 'Io *mi* alzo, tu *ti* lavi, lui *si* veste.', 'mi, ti, si.'),
    K('Klicke alle Zeitwörter für die Reihenfolge an.', '*prima* colazione *poi* scuola *dopo* casa *infine*', 'prima, poi, dopo, infine.'),
    S('Ordne den Morgen.', ['Mi sveglio.', 'Mi alzo.', 'Faccio la doccia.', 'Faccio colazione.', 'Vado a scuola.'], 'Aufwachen, aufstehen, duschen, frühstücken, losgehen.', false),
    S('Ordne zu einem Satz.', ['Di', 'solito', 'mi', 'alzo', 'alle', 'sette.'], 'Di solito mi alzo alle sette.', true),
    S('Ordne zu einer Frage.', ['Posso', 'uscire', 'con', 'Marco', 'stasera?'], 'Posso uscire con Marco stasera?', true),
    H('Mi alzo alle sei e mezza.', 'Wann steht die Person auf?', ['um 6:30', 'um 5:30', 'um 7:30', 'um 6:15'], 0, 'sei e mezza = 6:30 (halb sieben).'),
    H('Dopo la scuola devo fare i compiti e poi posso uscire.', 'Was kommt zuerst?', ['Hausaufgaben', 'Ausgehen', 'Schule und dann Ausgehen', 'Essen'], 0, 'devo fare i compiti e poi posso uscire.'),
    H('La domenica ci svegliamo tardi.', 'Was passiert am Sonntag?', ['Wir wachen spät auf.', 'Wir wachen früh auf.', 'Wir gehen spät schlafen.', 'Wir stehen früh auf.'], 0, 'tardi = spät.'),
    D('Mi lavo i denti.', ['Mi lavo i denti.'], 'Ich putze mir die Zähne.'),
    D('A che ora ti svegli?', ['A che ora ti svegli?'], 'Um wie viel Uhr wachst du auf?'),
    D('Non posso, devo studiare.', ['Non posso, devo studiare.'], 'Ich kann nicht, ich muss lernen.'),
    HV('Jemand erzählt vom Samstag.', [['', 'Il sabato non devo andare a scuola. Mi sveglio alle nove e faccio colazione con calma. Poi devo aiutare mio padre in giardino. Il pomeriggio mi riposo e la sera posso uscire fino alle undici.']],
      [['Wann wacht die Person auf?', ['um neun', 'um sieben', 'um elf'], 0], ['Was muss sie tun?', ['im Garten helfen', 'Hausaufgaben machen', 'einkaufen'], 0], ['Wie lange darf sie am Abend ausgehen?', ['bis elf', 'bis zehn', 'bis neun'], 0]],
      'devo aiutare = ich muss helfen, fino alle undici = bis elf.')
  ]
});
