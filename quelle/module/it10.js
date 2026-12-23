/* it10: Unterwegs: Verkehrsmittel, Weg, Quartier */
Object.assign(THEMEN.find(t => t.id === 'it10'), {
  inhalt: [
    { h: 'Wohin und wo übernachten?', html: `
      ${tab(['Urlaubsorte', 'Unterkünfte'], [
        [V('il mare') + ' Meer', V('l’albergo') + ' · ' + V('l’hotel') + ' Hotel'],
        [V('la montagna') + ' Gebirge', V('l’ostello') + ' Jugendherberge'],
        [V('il lago') + ' See', V('il campeggio') + ' Campingplatz'],
        [V('la campagna') + ' Land', V('l’agriturismo') + ' Urlaub am Bauernhof'],
        [V('l’isola') + ' Insel', V('la pensione') + ' Pension'],
        [V('la città') + ' Stadt', V('la tenda') + ' Zelt']
      ])}
      <p>${V('Andiamo al mare.')} ${V('Andiamo in montagna.')} ${V('Passiamo due settimane al lago.')}</p>` },
    { h: 'Verkehrsmittel: in, con oder a piedi?', html: `
      <p>Für Fahrzeuge nimmt man ${E('in')} ohne Artikel: ${V('in treno')}, ${V('in macchina')}, ${V('in autobus')}, ${V('in aereo')}, ${V('in nave')}, ${V('in bici')}. Zu Fuß heißt ${V('a piedi')}, zu Pferd ${V('a cavallo')}.</p>
      <p>Meinst du ein bestimmtes Fahrzeug, steht ${E('con')} mit Artikel: ${V('Arrivo con il treno delle otto.')} ${V('Vado con la macchina di mio zio.')}</p>` },
    { h: 'Nach dem Weg fragen und ihn beschreiben', html: `
      ${tab(['Frage', 'Deutsch'], [
        [V('Scusi, dov’è la stazione?'), 'Entschuldigen Sie, wo ist der Bahnhof?'],
        [V('Come arrivo in centro?'), 'Wie komme ich ins Zentrum?'],
        [V('È lontano?') + ' · ' + V('È vicino?'), 'Ist es weit? Ist es nah?'],
        [V('Quanto ci vuole?'), 'Wie lange dauert es?']
      ])}
      ${tab(['Weg', 'du', 'Sie'], [
        ['geradeaus gehen', V('Va’ sempre dritto.'), V('Vada sempre dritto.')],
        ['rechts abbiegen', V('Gira a destra.'), V('Giri a destra.')],
        ['links abbiegen', V('Gira a sinistra.'), V('Giri a sinistra.')],
        ['den Platz überqueren', V('Attraversa la piazza.'), V('Attraversi la piazza.')],
        ['die erste Straße', V('Prendi la prima a destra.'), V('Prenda la prima a destra.')]
      ])}
      <p>Orientierungspunkte: ${V('al semaforo')} (bei der Ampel), ${V('all’incrocio')} (bei der Kreuzung), ${V('davanti alla chiesa')} (vor der Kirche), ${V('dopo il ponte')} (nach der Brücke).</p>` },
    { h: 'An der Rezeption', html: `
      ${tab(['Du sagst', 'Deutsch'], [
        [V('Ho una prenotazione a nome Huber.'), 'Ich habe eine Reservierung auf den Namen Huber.'],
        [V('Avete una camera libera?'), 'Habt ihr ein freies Zimmer?'],
        [V('Una camera singola o doppia?'), 'Ein Einzel- oder Doppelzimmer?'],
        [V('Quanto costa una notte?'), 'Was kostet eine Nacht?'],
        [V('La colazione è compresa?'), 'Ist das Frühstück dabei?'],
        [V('A che ora è la colazione?'), 'Um wie viel Uhr ist das Frühstück?'],
        [V('Ecco la chiave.'), 'Hier ist der Schlüssel.'],
        [V('Dov’è la doccia?'), 'Wo ist die Dusche?']
      ])}` },
    { h: 'Von Orten erzählen', html: `
      <p>Beschreibe so: ${V('La città è bellissima e piena di turisti.')} ${V('Il campeggio si trova vicino alla spiaggia.')} ${V('Ci sono tante cose da vedere.')} Mit ${E('-issimo')} verstärkst du: ${V('bello → bellissimo')}, ${V('tranquillo → tranquillissimo')}.</p>` },
    { h: 'Schreiben: Anfrage und Urlaubsgruß per E-Mail', html: `
      ${tab(['Teil', 'an Freunde (informell)', 'an Unbekannte (formell)'], [
        ['Betreff', V('Saluti dal lago'), V('Richiesta di informazioni')],
        ['Anrede', V('Ciao Giulia,') + ' / ' + V('Cara Giulia,'), V('Gentile signora Rossi,')],
        ['Einstieg', V('Come stai? Qui è bellissimo!'), V('Vorrei prenotare una camera doppia.')],
        ['Schluss', V('Un abbraccio') + ' / ' + V('A presto'), V('Cordiali saluti')]
      ])}
      <p>${E('Caro')} für Burschen und Männer, ${E('Cara')} für Mädchen und Frauen. Unter der Grußformel steht dein Name. Beginne nach der Anrede mit einem Großbuchstaben oder klein, beides kommt vor.</p>` }
  ],
  merke: `<p>${E('in treno, in macchina, a piedi')}. Bestimmtes Fahrzeug: ${E('con il treno')}.</p><p>${E('a destra')} rechts, ${E('a sinistra')} links, ${E('dritto')} geradeaus.</p><p>${E('al mare, al lago, in montagna, in campagna')}.</p>`,
  fehler: `<p>„in piedi“ heißt „stehend“, zu Fuß heißt ${E('a piedi')}.</p><p>„con il treno“ bei einem bestimmten Zug, sonst ${E('in treno')}.</p><p>${E('la camera')} ist das Zimmer, nicht die Kamera (${E('la macchina fotografica')}).</p>`,
  eltern: `<p>Zeichnen Sie einen kleinen Ortsplan und lassen Sie Wege beschreiben. Oder spielen Sie Rezeption: Zimmer, Preis, Frühstück, Schlüssel.</p>`,
  karten: [
    ['il mare', 'das Meer'], ['la montagna', 'das Gebirge / der Berg'], ['il lago', 'der See'], ['la spiaggia', 'der Strand'], ['l’isola', 'die Insel'], ['l’albergo', 'das Hotel'], ['l’ostello', 'die Jugendherberge'], ['il campeggio', 'der Campingplatz'], ['la tenda', 'das Zelt'], ['la prenotazione', 'die Reservierung'],
    ['la camera singola', 'das Einzelzimmer'], ['la camera doppia', 'das Doppelzimmer'], ['la chiave', 'der Schlüssel'], ['la doccia', 'die Dusche'], ['il treno', 'der Zug'], ['l’aereo', 'das Flugzeug'], ['la macchina', 'das Auto'], ['la nave', 'das Schiff'], ['a piedi', 'zu Fuß'], ['il biglietto', 'die Fahrkarte'],
    ['la stazione', 'der Bahnhof'], ['il semaforo', 'die Ampel'], ['l’incrocio', 'die Kreuzung'], ['il ponte', 'die Brücke'], ['la piazza', 'der Platz'], ['a destra', 'rechts'], ['a sinistra', 'links'], ['sempre dritto', 'immer geradeaus'], ['lontano', 'weit'], ['vicino', 'nah / in der Nähe'],
    ['Quanto ci vuole?', 'Wie lange dauert es?'], ['Scusi, dov’è la stazione?', 'Entschuldigen Sie, wo ist der Bahnhof?'], ['le vacanze', 'die Ferien'], ['Un abbraccio', 'Eine Umarmung / Liebe Grüße'], ['Cordiali saluti', 'Mit freundlichen Grüßen']
  ],
  pool: [
    A('Wie beginnst du eine E-Mail an deine Freundin Lea?', ['Cara Lea,', 'Gentile Lea,', 'Caro Lea,', 'Cordiali Lea,'], 0, 'cara für Freundinnen.'),
    A('Wie endet ein formelles Schreiben?', ['Cordiali saluti', 'Un bacio', 'Ciao ciao', 'A presto, bella'], 0, 'Cordiali saluti = Mit freundlichen Grüßen.'),
    S('Ordne die Anfrage.', ['Oggetto: Richiesta di informazioni', 'Gentile signora Rossi,', 'vorrei prenotare una camera doppia.', 'Cordiali saluti', 'Marta Huber'], 'Betreff, Anrede, Anliegen, Gruß, Name.', false),
    D('Cara Sara, come stai?', ['Cara Sara, come stai?'], 'Liebe Sara, wie geht es dir?'),
    A('Du fährst mit dem Zug (allgemein).', ['in treno', 'a treno', 'con treno', 'su il treno'], 0, 'in + Fahrzeug ohne Artikel.'),
    A('Du gehst zu Fuß.', ['a piedi', 'in piedi', 'con piedi', 'in pied'], 0, 'a piedi.'),
    A('„Arrivo ___ treno delle sei.“', ['con il', 'in', 'a', 'nel'], 0, 'bestimmter Zug: con il treno.'),
    A('„Andiamo ___ montagna.“', ['in', 'a', 'al', 'sul'], 0, 'in montagna.'),
    A('„Andiamo ___ mare.“', ['al', 'in', 'a la', 'nel'], 0, 'al mare.'),
    A('Was heißt „Vada sempre dritto“?', ['Gehen Sie immer geradeaus.', 'Biegen Sie rechts ab.', 'Gehen Sie immer links.', 'Bleiben Sie stehen.'], 0, 'dritto = geradeaus.'),
    A('Was ist ein „semaforo“?', ['eine Ampel', 'eine Kreuzung', 'eine Brücke', 'ein Wegweiser'], 0, 'semaforo = Ampel.'),
    A('Was fragst du, um nach dem Frühstück zu fragen?', ['La colazione è compresa?', 'La camera è doppia?', 'Dov’è la chiave?', 'Quanto ci vuole?'], 0, 'compresa = inbegriffen.'),
    A('Was ist eine „camera singola“?', ['ein Einzelzimmer', 'eine Kamera', 'ein Doppelzimmer', 'ein Schlafsaal'], 0, 'camera = Zimmer.'),
    A('Du willst wissen, wie lange der Weg dauert.', ['Quanto ci vuole?', 'Quanto costa?', 'Che ora è?', 'Quanti anni hai?'], 0, 'Quanto ci vuole? = Wie lange dauert es?'),
    A('„Il campeggio si trova ___ spiaggia.“ (nahe bei)', ['vicino alla', 'vicino la', 'vicino di', 'vicino nella'], 0, 'vicino a + la = alla.'),
    A('Was bedeutet „bellissima“?', ['wunderschön', 'ein bisschen schön', 'nicht schön', 'schöner als'], 0, '-issimo verstärkt.'),
    L('Vado a scuola ___ bici.', ['in'], 'in bici.'),
    L('Vado a scuola ___ piedi.', ['a'], 'a piedi.'),
    L('Ho una prenotazione a ___ Gruber.', ['nome'], 'a nome = auf den Namen.'),
    L('Scusi, ___’è la piazza?', ['dov'], 'dov’è = wo ist.', 'Ergänze das Fragewort.'),
    L('Giri a sinistra ___ semaforo.', ['al'], 'a + il = al.'),
    L('Attraversi ___ ponte.', ['il'], 'il ponte ist männlich.'),
    L('Avete una camera ___? (frei)', ['libera'], 'libero/libera = frei; camera ist weiblich.'),
    L('Passiamo le vacanze ___ lago.', ['al'], 'al lago.'),
    Z('in oder a?', ['in', 'a'], [['treno', 0], ['piedi', 1], ['macchina', 0], ['cavallo', 1], ['aereo', 0], ['autobus', 0]], 'a piedi und a cavallo, sonst in.'),
    Z('Ort oder Unterkunft?', ['Urlaubsort', 'Unterkunft'], [['il lago', 0], ['l’ostello', 1], ['il mare', 0], ['il campeggio', 1], ['l’isola', 0], ['l’albergo', 1]], 'Ort: See, Meer, Insel.'),
    Z('du oder Sie?', ['du', 'Sie'], [['Gira a destra.', 0], ['Giri a destra.', 1], ['Prendi la prima.', 0], ['Prenda la prima.', 1], ['Attraversa la piazza.', 0], ['Attraversi la piazza.', 1]], 'Verben auf -are: du -a, Sie -i. Verben auf -ere: du -i, Sie -a.'),
    K('Klicke alle Verkehrsmittel an.', '*treno* spiaggia *aereo* chiave *nave* *autobus* piazza', 'treno, aereo, nave, autobus.'),
    K('Klicke alle Richtungsangaben an.', '*destra* camera *sinistra* notte *dritto* doccia', 'destra, sinistra, dritto.'),
    S('Ordne die Wegbeschreibung.', ['Vada sempre dritto.', 'Al semaforo giri a sinistra.', 'Poi attraversi il ponte.', 'La stazione è lì, a destra.'], 'geradeaus, links, Brücke, Ziel rechts.', false),
    S('Ordne das Gespräch an der Rezeption.', ['Buonasera, ho una prenotazione.', 'A che nome?', 'A nome Huber.', 'Ecco la chiave, camera dodici.', 'Grazie, a che ora è la colazione?', 'Dalle sette alle dieci.'], 'Ankommen, Name, Schlüssel, Frage, Antwort.', false),
    S('Ordne zu einer Frage.', ['Scusi,', 'come', 'arrivo', 'in', 'centro?'], 'Scusi, come arrivo in centro?', true),
    H('Vada dritto e poi giri a destra.', 'Was sollst du tun?', ['geradeaus, dann rechts', 'geradeaus, dann links', 'rechts, dann geradeaus', 'umdrehen'], 0, 'dritto = geradeaus, destra = rechts.'),
    H('La camera doppia costa ottanta euro a notte.', 'Was kostet die Nacht?', ['80 Euro', '18 Euro', '90 Euro', '70 Euro'], 0, 'ottanta = 80.'),
    H('Andiamo in Sicilia con la nave.', 'Womit reisen sie?', ['mit dem Schiff', 'mit dem Flugzeug', 'mit dem Zug', 'mit dem Auto'], 0, 'nave = Schiff.'),
    D('Dov’è la stazione?', ['Dov’è la stazione?'], 'Wo ist der Bahnhof?'),
    D('Ho una prenotazione.', ['Ho una prenotazione.'], 'Ich habe eine Reservierung.'),
    D('Gira a sinistra al semaforo.', ['Gira a sinistra al semaforo.'], 'Bieg bei der Ampel links ab.'),
    HV('Jemand fragt nach dem Weg.', [['A', 'Scusi, come arrivo all’ostello?'], ['B', 'È vicino. Vada sempre dritto fino alla piazza.'], ['A', 'E poi?'], ['B', 'Poi giri a sinistra, dopo la chiesa. L’ostello è a destra.'], ['A', 'Quanto ci vuole a piedi?'], ['B', 'Circa dieci minuti.']],
      [['Wohin will die Person?', ['zur Jugendherberge', 'zum Bahnhof', 'zum Strand'], 0], ['Wo biegt man ab?', ['nach der Kirche links', 'vor der Kirche rechts', 'bei der Ampel links'], 0], ['Wie lange geht man?', ['etwa 10 Minuten', 'etwa 20 Minuten', 'eine halbe Stunde'], 0]],
      'dopo la chiesa = nach der Kirche, circa dieci minuti = etwa zehn Minuten.')
  ]
});
