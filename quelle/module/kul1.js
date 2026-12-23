/* kul1: Am Tisch */
Object.assign(THEMEN.find(t => t.id === 'kul1'), {
  inhalt: [
    { h: 'Vier Mahlzeiten und ein großes Menü', html: `
      <p>Die Mahlzeiten heißen ${V('la colazione')} (Frühstück), ${V('il pranzo')} (Mittagessen), ${V('la merenda')} (Jause) und ${V('la cena')} (Abendessen). Das Frühstück ist oft klein und süß, das Abendessen beginnt meist später als in Österreich.</p>
      <p>Ein großes Essen hat mehrere Gänge, niemand muss alle bestellen:</p>
      ${tab(['Gang', 'Italienisch', 'Beispiele'], [
        ['Vorspeise', V('l’antipasto'), 'Bruschetta, Oliven, Schinken'], ['erster Gang', V('il primo'), 'Pasta, Risotto, Suppe'],
        ['zweiter Gang', V('il secondo'), 'Fleisch oder Fisch'], ['Beilage (extra bestellt)', V('il contorno'), 'Salat, Gemüse, Erdäpfel'], ['Nachspeise', V('il dolce'), 'Kuchen, Obst, Eis']
      ])}` },
    { h: 'Jede Region kocht anders', html: `
      <p>„Die“ italienische Küche gibt es eigentlich nicht. Was auf den Tisch kommt, hängt stark von der Gegend ab: Im Norden kocht man viel mit Reis und Butter, im Süden mit Olivenöl, Paradeisern und Fisch.</p>
      ${tab(['Region', 'Stadt', 'Spezialität'], [
        [V('la Liguria'), V('Genova'), V('il pesto') + ' (Sauce mit Basilikum)'], [V('la Lombardia'), V('Milano'), V('il risotto allo zafferano') + ' (Safranreis)'],
        [V('l’Emilia-Romagna'), V('Bologna'), V('il ragù') + ' (Fleischsauce), ' + V('i tortellini')], [V('la Campania'), V('Napoli'), V('la pizza')],
        [V('la Sicilia'), V('Palermo'), V('i cannoli') + ' (gefüllte Teigrollen)'], [V('l’Alto Adige') + ' (Südtirol)', V('Bolzano'), V('i canederli') + ' (Knödel)']
      ])}
      <p>So fragst du nach: ${V('Qual è il piatto tipico?')} (Was ist das typische Gericht?) ${V('Che cosa c’è dentro?')} (Was ist da drin?)</p>` },
    { h: 'Im Lokal: vom Tisch bis zur Rechnung', html: `
      ${tab(['Du sagst / hörst', 'Deutsch'], [
        [V('Un tavolo per quattro, per favore.'), 'Einen Tisch für vier, bitte.'],
        [V('Il menù, per favore.'), 'Die Speisekarte, bitte.'],
        [V('Come primo prendo il risotto.'), 'Als ersten Gang nehme ich das Risotto.'],
        [V('Sono vegetariano.') + ' / ' + V('Sono vegetariana.'), 'Ich bin Vegetarier / Vegetarierin.'],
        [V('Sono allergico alle noci.') + ' / ' + V('Sono allergica alle noci.'), 'Ich bin gegen Nüsse allergisch.'],
        [V('Il conto, per favore.'), 'Die Rechnung, bitte.']
      ])}
      <p>Vor dem Essen wünscht man ${V('Buon appetito!')}, beim Anstoßen sagt man ${V('Salute!')}. Auf der Rechnung steht manchmal ${V('il coperto')}, ein Betrag für das Gedeck.</p>
      <p>Wer ${V('un caffè')} bestellt, bekommt einen Espresso. Trinkt man ihn stehend an der Theke (${V('al banco')}), kostet er meist weniger als am Tisch.</p>` }
  ],
  merke: `<p>Gänge: ${E('antipasto, primo, secondo, contorno, dolce')}.</p><p>${E('Come primo prendo …')} = Als ersten Gang nehme ich …</p><p>${E('un caffè')} = Espresso.</p>`,
  fehler: `<p>${E('il primo')} ist der erste <b>Gang</b>, nicht die Vorspeise: Die heißt ${E('l’antipasto')}.</p><p>${E('il menù')} ist die Speisekarte. ${E('la carta')} kann auch Papier heißen.</p>`,
  eltern: `<p>Spielen Sie Restaurant: Sie sind die Bedienung, die lernende Person fragt nach dem typischen Gericht, bestellt drei Gänge und verlangt die Rechnung.</p>`,
  karten: [
    ['la colazione', 'das Frühstück'], ['il pranzo', 'das Mittagessen'], ['la cena', 'das Abendessen'], ['la merenda', 'die Jause'], ['l’antipasto', 'die Vorspeise'], ['il primo', 'der erste Gang'], ['il secondo', 'der zweite Gang'], ['il contorno', 'die Beilage'], ['il dolce', 'die Nachspeise'],
    ['Buon appetito!', 'Guten Appetit!'], ['Salute!', 'Prost!'], ['il conto', 'die Rechnung'], ['al banco', 'an der Theke'], ['il coperto', 'das Gedeck'], ['il menù', 'die Speisekarte'], ['il tavolo', 'der Tisch'],
    ['la regione', 'die Region'], ['il piatto tipico', 'das typische Gericht'], ['Che cosa c’è dentro?', 'Was ist da drin?'], ['il nord', 'der Norden'], ['il sud', 'der Süden'], ['il burro', 'die Butter'], ['l’olio d’oliva', 'das Olivenöl'], ['la noce', 'die Nuss'],
    ['vegetariano', 'vegetarisch'], ['allergico', 'allergisch'], ['la forchetta', 'die Gabel'], ['il tovagliolo', 'die Serviette']
  ],
  pool: [
    A('Was bekommst du, wenn du in Italien „un caffè“ bestellst?', ['einen Espresso', 'einen Verlängerten', 'einen Milchkaffee', 'einen Eiskaffee'], 0, 'caffè = Espresso.'),
    A('Was ist „il primo“?', ['der erste Gang, z. B. Pasta', 'die Vorspeise, z. B. Salat', 'die Nachspeise', 'das Frühstück'], 0, 'primo: Pasta, Risotto, Suppe.'),
    A('Was ist „il contorno“?', ['die Beilage', 'die Rechnung', 'das Gedeck', 'die Suppe'], 0, 'contorno = Beilage.'),
    A('Wie heißt das Abendessen?', ['la cena', 'il pranzo', 'la colazione', 'la merenda'], 0, 'cena = Abendessen, pranzo = Mittagessen.'),
    A('Was sagst du vor dem Essen?', ['Buon appetito!', 'Buonanotte!', 'Salute!', 'Buon compleanno!'], 0, 'Buon appetito = Guten Appetit.'),
    A('Was heißt „al banco“?', ['an der Theke', 'auf der Bank', 'am Tisch', 'bei der Sparkasse'], 0, 'al banco trinken: stehend an der Theke.'),
    A('Welche Stadt ist für „il ragù“ bekannt?', ['Bologna', 'Venezia', 'Bolzano', 'Palermo'], 0, 'Bologna liegt in der Emilia-Romagna.'),
    A('Was sind „i canederli“?', ['Knödel', 'Nudeln', 'Kekse', 'Fischstücke'], 0, 'canederli = Knödel, typisch für Südtirol und das Trentino.'),
    A('Womit kocht man im Süden besonders viel?', ['mit Olivenöl', 'mit Butter', 'mit Knödeln', 'mit Sauerkraut'], 0, 'im Süden Olivenöl, im Norden oft Butter.'),
    A('Wie fragst du nach dem typischen Gericht?', ['Qual è il piatto tipico?', 'Quanto costa il tavolo?', 'Dov’è il piatto?', 'Chi è tipico?'], 0, 'piatto tipico = typisches Gericht.'),
    A('Lisa isst kein Fleisch. Was sagt sie?', ['Sono vegetariana.', 'Sono vegetariano.', 'Ho vegetariana.', 'Sono il contorno.'], 0, 'weiblich: vegetariana.'),
    A('Was ist „il coperto“?', ['ein Betrag für das Gedeck', 'das Trinkgeld', 'der Deckel vom Topf', 'die Decke am Bett'], 0, 'coperto steht manchmal auf der Rechnung.'),
    L('Il ___, per favore. (Rechnung)', ['conto'], 'il conto = die Rechnung.'),
    L('Un tavolo ___ quattro, per favore.', ['per'], 'per quattro = für vier.'),
    L('Come primo ___ il risotto. (nehme ich)', ['prendo'], 'prendere: io prendo.'),
    L('Marco è vegetarian___.', ['o'], 'männlich: -o.', 'Ergänze die Endung.'),
    L('Anna è allergic___ alle noci.', ['a'], 'weiblich: -a.', 'Ergänze die Endung.'),
    L('Il pesto è tipico di ___. (Genua)', ['Genova'], 'Genua = Genova.'),
    L('Che cosa ___ dentro? (gibt es)', ['c’è', "c'è"], 'Che cosa c’è dentro? = Was ist da drin?'),
    Z('Wann isst man das?', ['mattina', 'mezzogiorno', 'sera'], [['la colazione', 0], ['il pranzo', 1], ['la cena', 2]], 'colazione früh, pranzo mittags, cena abends.'),
    Z('Welcher Gang?', ['antipasto', 'primo', 'dolce'], [['le olive', 0], ['il risotto', 1], ['la torta', 2], ['la bruschetta', 0], ['le lasagne', 1], ['il gelato', 2]], 'olive und bruschetta als Vorspeise, Pasta und Reis als primo, Süßes als dolce.'),
    Z('Norden oder Süden?', ['nord', 'sud'], [['Milano', 0], ['Napoli', 1], ['Bolzano', 0], ['Palermo', 1], ['Genova', 0]], 'Mailand, Bozen und Genua im Norden, Neapel und Palermo im Süden.'),
    K('Klicke alle Gänge eines Menüs an.', '*antipasto* conto *primo* tavolo *secondo* *dolce* coperto', 'antipasto, primo, secondo, dolce.'),
    K('Klicke alles an, was man essen kann.', '*tortellini* forchetta *risotto* tovagliolo *cannoli* menù', 'tortellini, risotto, cannoli.'),
    S('Ordne die Gänge eines großen Essens.', ['l’antipasto', 'il primo', 'il secondo', 'il dolce', 'il caffè'], 'antipasto, primo, secondo, dolce, caffè.'),
    S('Ordne zu einer Frage.', ['Qual', 'è', 'il', 'piatto', 'tipico?'], 'Qual è il piatto tipico?', true),
    H('Un tavolo per sei, per favore.', 'Für wie viele Personen ist der Tisch?', ['für sechs', 'für sieben', 'für zwei', 'für drei'], 0, 'sei = sechs.'),
    H('A pranzo mangio un primo e poi la frutta.', 'Was isst die Person mittags?', ['einen ersten Gang und dann Obst', 'eine Vorspeise und ein Eis', 'nur Obst', 'Fleisch und Salat'], 0, 'primo, poi la frutta.'),
    H('Sono allergica alle noci.', 'Was darf nicht im Essen sein?', ['Nüsse', 'Milch', 'Eier', 'Fisch'], 0, 'le noci = die Nüsse.'),
    D('Buon appetito!', ['Buon appetito!'], 'Guten Appetit!'),
    D('Il conto, per favore.', ['Il conto, per favore.'], 'Die Rechnung, bitte.'),
    D('Come primo prendo la zuppa.', ['Come primo prendo la zuppa.'], 'Als ersten Gang nehme ich die Suppe.'),
    HV('Im Lokal: Ein Gast fragt nach.', [['A', 'Buonasera! Qual è il piatto tipico?'], ['B', 'Il risotto allo zafferano. È molto buono.'], ['A', 'Che cosa c’è dentro? Sono vegetariano.'], ['B', 'Riso, burro, formaggio e zafferano. Niente carne.'], ['A', 'Perfetto, prendo il risotto e un’insalata.']],
      [['Was wird empfohlen?', ['Safranrisotto', 'Knödel', 'Pizza'], 0], ['Was isst der Gast nicht?', ['Fleisch', 'Käse', 'Reis'], 0], ['Was bestellt der Gast dazu?', ['einen Salat', 'eine Suppe', 'ein Eis'], 0]],
      'niente carne = kein Fleisch, un’insalata = ein Salat.')
  ]
});
