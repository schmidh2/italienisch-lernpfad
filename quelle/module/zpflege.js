/* Wochenpflege: laufend ergänzte Aufgaben und Abfragekarten (eigene Sätze). Lädt nach allen Kapiteln. */
const mehr = (id, aufgaben, karten) => { const t = THEMEN.find(x => x.id === id); t.pool.push(...aufgaben); t.karten.push(...karten); };
/* 21.12.2026 */
mehr('it0', [
  A('Wie klingt „gli“ in „famiglia“?', ['ähnlich wie „lj“', 'wie „gli“ in „Glied“', 'wie „dschi“', 'wie „ki“'], 0, '„gli“ klingt ähnlich wie „lj“: fa-mi-lja.'),
  A('Wie klingt „sch“ in „schiena“?', ['wie „sk“', 'wie „sch“ in „Schule“', 'wie „tsch“', 'wie „s“'], 0, 'Das h macht das c hart: s + k.'),
  L('Che ___ significa „domani“? (Was)', 'cosa', 'Che cosa significa …? = Was bedeutet …?'),
  K('Klicke alle Wörter an, in denen das g hart klingt (wie in „Gans“).', '*gatto* gelato *spaghetti* giorno *lago*', 'g vor a, o, u und gh = hart; g vor e und i = „dsch“.'),
  H('Può ripetere, per favore?', 'Was möchte die Person?', ['dass man etwas wiederholt', 'dass man leiser spricht', 'dass man das Buch öffnet', 'dass man etwas aufschreibt'], 0, 'ripetere = wiederholen.')
], [['il quaderno', 'das Heft'], ['la penna', 'der Kugelschreiber'], ['la parola', 'das Wort'], ['la lezione', 'die Unterrichtsstunde']]);
mehr('it1', [
  A('Welche Zahl ist „sedici“?', ['16', '6', '17', '60'], 0, 'sei = 6, sedici = 16, sessanta = 60.'),
  L('Noi ___ di Vienna. (essere)', 'siamo', 'io sono, tu sei, lui/lei è, noi siamo.'),
  L('Che lingue ___? – Parlo tedesco e italiano. (du)', 'parli', 'tu parli = du sprichst.'),
  S('Ordne zu einem Satz.', ['La', 'mia', 'amica', 'ha', 'diciassette', 'anni.'], 'La mia amica ha diciassette anni. = Meine Freundin ist siebzehn Jahre alt.'),
  H('Non mi piace il giallo, preferisco il blu.', 'Welche Farbe mag die Person lieber?', ['Blau', 'Gelb', 'Grün', 'Rot'], 0, 'preferisco = ich mag lieber; giallo = gelb.')
], [['undici', 'elf'], ['tredici', 'dreizehn'], ['il cognome', 'der Nachname'], ['la lingua', 'die Sprache']]);
mehr('kul2', [
  A('Was macht „il bagnino“?', ['Er passt auf die Badenden auf.', 'Er verkauft Eis.', 'Er putzt das Badezimmer.', 'Er fährt ein Schiff.'], 0, 'il bagnino = der Bademeister, der Rettungsschwimmer.'),
  L('D’estate prendiamo il ___ in spiaggia. (Wir sonnen uns.)', 'sole', 'prendere il sole = sonnenbaden.'),
  L('Il quindici agosto è ___. (Feiertag)', 'Ferragosto', 'Am 15. August feiert man in Italien Ferragosto.'),
  S('Ordne zu einem Satz.', ['Secondo', 'me', 'la', 'spiaggia', 'è', 'troppo', 'affollata.'], 'Secondo me la spiaggia è troppo affollata. = Meiner Meinung nach ist der Strand zu voll.'),
  H('Il mio ombrellone è rosso e il lettino è bianco.', 'Welche Farbe hat die Liege?', ['weiß', 'rot', 'blau', 'gelb'], 0, 'il lettino = die Liege, bianco = weiß; der Sonnenschirm ist rot.')
], [['la conchiglia', 'die Muschel'], ['l’onda', 'die Welle'], ['nuotare', 'schwimmen'], ['il gelato', 'das Eis']]);

/* 23.12.2026 */
mehr('it2', [
  L('Io ___ un cappuccino. (prendere)', 'prendo', 'prendere: prendo, prendi, prende.'),
  A('Wie fragst du höflich nach der Rechnung?', ['Il conto, per favore.', 'Il conte, per favore.', 'La conta, per piacere di.', 'Quanto conto sono?'], 0, 'il conto = die Rechnung.'),
  S('Ordne die Wörter zu einem Satz.', ['Vorrei', 'un', 'bicchiere', 'd’acqua,', 'per', 'favore.'], 'Vorrei … = Ich hätte gern …'),
  L('Quanto ___? (es kostet)', 'costa', 'Quanto costa? = Wie viel kostet das?'),
  H('Un tè al limone, per favore.', 'Du hörst eine Bestellung. Was wird bestellt?', ['Tee mit Zitrone', 'Tee mit Milch', 'Zitroneneis', 'Kaffee mit Milch'], 0, 'il tè = der Tee, il limone = die Zitrone.')
], [['il bicchiere', 'das Glas'], ['la tazza', 'die Tasse'], ['la spremuta', 'der frisch gepresste Saft'], ['il cameriere', 'der Kellner']]);
mehr('it3', [
  L('Quanti anni ___? Ho quindici anni. (du)', 'hai', 'Alter mit avere: Quanti anni hai?'),
  L('Il mio compleanno è ___ dieci maggio.', 'il', 'Datum mit Artikel: il dieci maggio.'),
  A('Was wünscht du zum Geburtstag?', ['Tanti auguri!', 'Buon appetito!', 'A domani!', 'Salute!'], 0, 'Tanti auguri = Alles Gute.'),
  S('Ordne die Wörter zu einem Satz.', ['La', 'festa', 'comincia', 'alle', 'sette.'], 'La festa comincia alle sette.'),
  A('Welche Zahl ist „diciassette“?', ['17', '16', '18', '70'], 0, 'diciassette = 17.')
], [['il palloncino', 'der Luftballon'], ['la sorpresa', 'die Überraschung'], ['la candela', 'die Kerze'], ['invitare', 'einladen']]);
mehr('it4', [
  L('A che ora ___ la lezione? (beginnt)', 'comincia', 'cominciare: la lezione comincia.'),
  L('Sono ___ nove. (Es ist neun Uhr.)', 'le', 'Uhrzeit: sono le …, außer è l’una.'),
  A('Wie sagst du „Es ist ein Uhr“?', ['È l’una.', 'Sono le una.', 'È le uno.', 'Sono l’una.'], 0, 'Bei eins steht die Einzahl: è l’una.'),
  S('Ordne die Wörter zu einem Satz.', ['Può', 'ripetere,', 'per', 'favore?'], 'Höfliche Bitte an die Lehrkraft.'),
  H('Aprite il libro a pagina venti.', 'Was sollt ihr tun?', ['das Buch auf Seite 20 aufschlagen', 'das Buch schließen', 'den Text auf Seite 12 abschreiben', 'zwanzig Sätze schreiben'], 0, 'aprire = öffnen, venti = 20.')
], [['la lavagna', 'die Tafel'], ['il gesso', 'die Kreide'], ['la cattedra', 'das Lehrerpult'], ['la pausa', 'die Pause']]);
mehr('it5', [
  L('___ sorella si chiama Giulia. (meine)', 'Mia', 'Bei Verwandten in der Einzahl ohne Artikel: mia sorella.'),
  L('I ___ genitori lavorano in città. (meine)', 'miei', 'Mehrzahl männlich mit Artikel: i miei.'),
  A('Wie heißt der Vater deines Vaters?', ['il nonno', 'lo zio', 'il nipote', 'il cugino'], 0, 'il nonno = der Großvater.'),
  Z('Männlich oder weiblich?', ['maschile', 'femminile'], [['il fratello', 0], ['la zia', 1], ['il cugino', 0], ['la nonna', 1]], 'Meist endet männlich auf -o, weiblich auf -a.'),
  S('Ordne die Wörter zu einem Satz.', ['Mio', 'zio', 'abita', 'a', 'Bologna.'], 'Mio zio abita a Bologna.')
], [['il parente', 'der Verwandte'], ['il gemello', 'der Zwilling'], ['la figlia', 'die Tochter'], ['sposato', 'verheiratet']]);
mehr('it6', [
  L('Stasera ___ al cinema? (gehen wir)', 'andiamo', 'andare: vado, vai, va, andiamo, andate, vanno.'),
  L('Mi piace ___ musica. (hören)', 'ascoltare', 'ascoltare musica = Musik hören.'),
  A('Welcher Satz ist richtig?', ['Mi piacciono i fumetti.', 'Mi piace i fumetti.', 'Io piaccio i fumetti.', 'Mi piacciono il fumetto.'], 0, 'Mehrzahl → piacciono.'),
  A('Eine Freundin fragt: „Vieni con noi?“ Du kannst nicht. Was sagst du?', ['Mi dispiace, non posso.', 'Sì, volentieri.', 'Che bello, vengo!', 'D’accordo, a dopo.'], 0, 'Mi dispiace = Es tut mir leid.'),
  S('Ordne die Wörter zu einem Satz.', ['Sabato', 'gioco', 'a', 'pallavolo', 'con', 'le', 'amiche.'], 'Sabato gioco a pallavolo con le amiche.')
], [['volentieri', 'gern'], ['la palestra', 'die Turnhalle'], ['il nuoto', 'das Schwimmen'], ['la partita', 'das Spiel, das Match']]);
mehr('it8', [
  L('Io ___ alzo alle sei e mezza.', 'mi', 'alzarsi: mi alzo.'),
  L('Lei ___ lava i denti dopo colazione.', 'si', 'lavarsi: si lava.'),
  A('Was bedeutet „Di solito faccio colazione alle sette“?', ['Normalerweise frühstücke ich um sieben.', 'Heute frühstücke ich nicht.', 'Um sieben gehe ich schlafen.', 'Ich koche immer um sieben Uhr.'], 0, 'di solito = normalerweise.'),
  S('Ordne die Wörter zu einem Satz.', ['La', 'sera', 'faccio', 'i', 'compiti', 'e', 'poi', 'leggo.'], 'La sera faccio i compiti e poi leggo.'),
  Z('Mattina o sera?', ['la mattina', 'la sera'], [['svegliarsi', 0], ['andare a letto', 1], ['fare colazione', 0], ['cenare', 1]], 'svegliarsi = aufwachen, cenare = zu Abend essen.')
], [['la sveglia', 'der Wecker'], ['lo spazzolino', 'die Zahnbürste'], ['la doccia', 'die Dusche'], ['il pigiama', 'der Schlafanzug']]);
mehr('it9', [
  L('Per la pasta ci vuole ___ litro d’acqua. (ein)', 'un', 'un litro: männlich.'),
  A('Welche Mengenangabe ist „ein halbes Kilo“?', ['mezzo chilo', 'un etto', 'due chili', 'un quarto di litro'], 0, 'mezzo = halb.'),
  L('Vorrei tre etti ___ prosciutto.', 'di', 'Nach Mengen steht di.'),
  S('Ordne die Wörter zu einem Satz.', ['Prima', 'taglio', 'le', 'cipolle,', 'poi', 'i', 'pomodori.'], 'Prima … poi = zuerst … dann.'),
  H('Ci servono quattro uova.', 'Was braucht man?', ['vier Eier', 'vier Trauben', 'vierzehn Eier', 'vier Äpfel'], 0, 'l’uovo, le uova = das Ei, die Eier.')
], [['la pentola', 'der Kochtopf'], ['il forno', 'der Backofen'], ['il coltello', 'das Messer'], ['il cucchiaio', 'der Löffel']]);
mehr('it10', [
  L('Scusi, dov’è la stazione? – Vada sempre ___. (geradeaus)', 'dritto', 'sempre dritto = immer geradeaus.'),
  L('Giri ___ destra al semaforo. (nach)', 'a', 'a destra = nach rechts.'),
  A('Du brauchst ein Zimmer für zwei Personen. Was verlangst du?', ['una camera doppia', 'una camera singola', 'un posto auto', 'un biglietto doppio'], 0, 'camera doppia = Doppelzimmer.'),
  S('Ordne die Wörter zu einem Satz.', ['Ad', 'agosto', 'andiamo', 'in', 'vacanza', 'sul', 'lago.'], 'Ad agosto andiamo in vacanza sul lago.'),
  H('Il treno per Firenze parte dal binario tre.', 'Von welchem Bahnsteig fährt der Zug?', ['Bahnsteig 3', 'Bahnsteig 13', 'Bahnsteig 30', 'Bahnsteig 6'], 0, 'il binario = das Gleis; tre = 3.')
], [['il distributore', 'die Tankstelle'], ['la mappa', 'der Stadtplan'], ['la valigia', 'der Koffer'], ['il binario', 'das Gleis']]);
mehr('kul1', [
  A('Was ist „il pesto alla genovese“ hauptsächlich?', ['eine Sauce mit Basilikum', 'eine kalte Tomatensuppe', 'ein Nachtisch', 'ein Fischgericht'], 0, 'Pesto aus Genua: Basilikum, Öl, Pinienkerne, Käse.'),
  A('Aus welcher Stadt stammt die Pizza Margherita der Überlieferung nach?', ['Napoli', 'Torino', 'Venezia', 'Trieste'], 0, 'Neapel gilt als Heimat der Pizza.'),
  Z('Dolce o salato?', ['dolce', 'salato'], [['il tiramisù', 0], ['le lasagne', 1], ['il gelato', 0], ['il prosciutto', 1]], 'dolce = süß, salato = salzig.'),
  L('Al bar un caffè si chiama spesso anche „un ___“.', 'espresso', 'Wer „un caffè“ bestellt, bekommt einen Espresso.'),
  A('Was ist eine „gelateria“?', ['ein Eisgeschäft', 'eine Bäckerei', 'eine Metzgerei', 'ein Buchladen'], 0, 'gelato = Speiseeis.')
], [['il basilico', 'das Basilikum'], ['la ricetta', 'das Rezept'], ['il cibo', 'das Essen'], ['lo spuntino', 'der Imbiss']]);
mehr('kul2', [
  A('Wie nennt man in Italien den Feiertag am 15. August?', ['Ferragosto', 'Capodanno', 'Epifania', 'Carnevale'], 0, 'Ferragosto liegt mitten im Sommer.'),
  A('Welche dieser Inseln gehört zu Italien?', ['la Sicilia', 'la Corsica', 'Maiorca', 'Creta'], 0, 'Korsika gehört zu Frankreich, Mallorca zu Spanien, Kreta zu Griechenland.'),
  L('La capitale d’Italia è ___.', 'Roma', 'Rom ist die Hauptstadt.'),
  Z('Mare o montagna?', ['al mare', 'in montagna'], [['la spiaggia', 0], ['il sentiero', 1], ['l’ombrellone', 0], ['il rifugio', 1]], 'spiaggia = Strand, rifugio = Schutzhütte.'),
  A('Was bedeutet „Buone vacanze!“?', ['Schöne Ferien!', 'Guten Abend!', 'Guten Appetit!', 'Gute Besserung!'], 0, 'vacanze = Ferien, Urlaub.')
], [['la spiaggia', 'der Strand'], ['il tramonto', 'der Sonnenuntergang'], ['l’isola', 'die Insel'], ['il rifugio', 'die Schutzhütte']]);
