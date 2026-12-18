import type { DagInhoud } from "./types";

/*
 * ✏️  HIER PAS JE DE INHOUD AAN
 *
 * Alle 25 dagen staan hieronder in de volgorde waarin ze geopend worden.
 * Overal waar "✏️" staat, moet jij nog je eigen tekst invullen.
 *
 * FOTO'S: zet je foto's in de map  public/fotos/  op GitHub (Add file → Upload files).
 * Gebruik de bestandsnaam die bij de dag staat, bv. dag-01.jpg. Een bestaand
 * bestand met dezelfde naam vervang je gewoon door het nieuwe. Zie public/fotos/LEESMIJ.txt.
 *
 * LINKS VOOR DE NFC-TAGS:  /01, /02 ... /25   (met je eigen domein ervoor)
 *
 * Overzicht (dag → inhoud → template):
 *  1 Jubileum Vivanda      herinnering       14 Koptelefoon         cadeau
 *  2 Kidibul               cadeau            15 Reggae Geel         muziek
 *  3 Gran Canaria          vluchtherinnering 16 Reese's             kraskaart
 *  4 Reese's               kraskaart         17 Afstuderen          tijdlijn
 *  5 Familiequiz           spel              18 Kidibul             cadeau
 *  6 Kidibul               cadeau            19 Halloween Star Wars fotopuzzel
 *  7 Wandeling Mol         doolhof           20 Reese's             cadeau
 *  8 Peelerz-kalender      deuren            21 Theater             herinnering
 *  9 Parijs                fotoboek          22 Keizertamarin       adoptie
 * 10 Reese's               liefdesrad        23 Winterland Hasselt  herinnering
 * 11 Experience Factory    memoryspel        24 Gouden parelhorloge cadeau
 * 12 Kidibul               cadeau            25 Verrassingsdate     brief
 * 13 Mechelen              speurtocht
 */
export const naamVanJou = "Tibo";
export const naamVanHaar = "Lieverd";

const foto = (naam: string) => `/fotos/${naam}.jpg`;

export const kalender: Partial<Record<number, DagInhoud>> = {
  // ───────────── Dag 1 · Ons jubileum bij Vivanda ─────────────
  1: {
    template: "herinnering",
    titel: "✏️ Titel, bv. Drie jaar samen",
    datum: "✏️ Datum, bv. 12 oktober 2026",
    foto: foto("dag-01"),
    fotoBeschrijving: "✏️ Korte beschrijving van de foto",
    verhaal: [
      "✏️ Eerste alinea van jullie verhaal bij Vivanda.",
      "✏️ Tweede alinea. Voeg gerust meer alinea's toe of haal er één weg.",
    ],
  },

  // ───────────── Dag 2 · Kidibul ─────────────
  2: {
    template: "cadeau",
    titel: "Een bruisend blikje liefde",
    intro: "Tik op het cadeau en ontdek jouw verfrissende verrassing.",
    cadeau: {
      emoji: "🧃",
      naam: "Kidibul appel-aardbei",
      beschrijving: "Een koud blikje Kidibul appel-aardbei, speciaal voor jou. Proost op ons!",
    },
  },

  // ───────────── Dag 3 · Gran Canaria ─────────────
  3: {
    template: "vluchtherinnering",
    titel: "Terug naar de zon",
    maand: "✏️ Maand van de reis",
    vertrek: "Thuis",
    bestemming: "Gran Canaria",
    // foto: foto("dag-03"),   // ← haal de // weg als je een foto in public/fotos/ hebt gezet
    verhaal: [
      "✏️ Eerste alinea over Gran Canaria.",
      "✏️ Tweede alinea. Wat wil je van die dagen nooit vergeten?",
    ],
  },

  // ───────────── Dag 4 · Reese's ─────────────
  4: {
    template: "kraskaart",
    titel: "Een beetje geluk, speciaal voor jou",
    intro: "Wat zou er onder dit laagje liefde zitten?",
    verrassing: {
      emoji: "🍫",
      titel: "Reese’s Cups",
      beschrijving: "Jouw favoriete combinatie van chocolade en pindakaas. Lekker voor jezelf… maar delen mag als je heel lief kijkt.",
    },
  },

  // ───────────── Dag 5 · Familiequiz ─────────────
  5: {
    template: "spel",
    titel: "Hoe goed ken je onze familiequiz?",
    intro: "✏️ Korte intro. Drie vragen over de quiz die we samen hebben gehost.",
    vragen: [
      {
        vraag: "✏️ Vraag 1 over de familiequiz",
        opties: ["✏️ Antwoord A", "✏️ Antwoord B", "✏️ Antwoord C"],
        juisteAntwoord: 0, // 0 = eerste optie, 1 = tweede, 2 = derde
        uitleg: "✏️ Optioneel: een kleine uitleg of grapje na het antwoord.",
      },
      {
        vraag: "✏️ Vraag 2",
        opties: ["✏️ Antwoord A", "✏️ Antwoord B", "✏️ Antwoord C"],
        juisteAntwoord: 1,
      },
      {
        vraag: "✏️ Vraag 3",
        opties: ["✏️ Antwoord A", "✏️ Antwoord B", "✏️ Antwoord C"],
        juisteAntwoord: 2,
      },
    ],
    beloning: "✏️ Wat ze krijgt als ze alles juist heeft, en je mooiste herinnering aan die avond.",
  },

  // ───────────── Dag 6 · Kidibul ─────────────
  6: {
    template: "cadeau",
    titel: "Dorst gekregen?",
    intro: "Tik op het cadeau, er wacht je iets lekkers.",
    cadeau: {
      emoji: "🥤",
      naam: "Nog een Kidibul appel-aardbei",
      beschrijving: "Want één blikje is nooit genoeg. Gezondheid!",
    },
  },

  // ───────────── Dag 7 · Wandeling in Mol ─────────────
  7: {
    template: "doolhof",
    titel: "Volg je hart door Mol",
    intro: "Help het hartje door het doolhof. Tik op de pijltjes of gebruik de pijltjestoetsen.",
    // # = muur, . = pad, S = start, E = einde. Pas het patroon gerust aan.
    raster: [
      "S.#....",
      ".#.###.",
      ".#...#.",
      ".####.#",
      ".....#.",
      "####.##",
      "......E",
    ],
    winnaar: "✏️ Jullie herinnering aan de wandeling in Mol. Dit bericht verschijnt als ze het einde bereikt.",
  },

  // ───────────── Dag 8 · Peelerz-adventskalender ─────────────
  8: {
    template: "deuren",
    titel: "Drie deuren, één geluk",
    intro: "Kies een deur en kijk wat erachter schuilt. Je mag zo vaak proberen als je wilt.",
    juisteDeur: 1, // 0, 1 of 2: de deur met het echte cadeau
    deuren: [
      { emoji: "🧦", titel: "✏️ Grappige nepdeur", beschrijving: "✏️ Een grapje, geen echt cadeau." },
      { emoji: "🍬", titel: "Een Peelerz-adventskalender", beschrijving: "Een eigen adventskalender vol Peelerz-snoepjes, speciaal voor jou. Zo wacht er naast onze kalender nóg een extra zoete verrassing op je." },
      { emoji: "🧸", titel: "✏️ Nog een nepdeur", beschrijving: "✏️ Nog een grapje." },
    ],
  },

  // ───────────── Dag 9 · Parijs ─────────────
  9: {
    template: "fotoboek",
    titel: "Ons Parijs",
    ondertitel: "Een klein boekje vol grote herinneringen",
    // Per pagina een foto toevoegen: haal de // weg en zet het bestand in public/fotos/.
    // Zonder foto verschijnt een mooi fotovakje.
    paginas: [
      { titel: "✏️ Titel pagina 1", tekst: "✏️ Verhaal pagina 1", fotoBeschrijving: "✏️ Beschrijving foto 1" /*, foto: foto("dag-09-1") */ },
      { titel: "✏️ Titel pagina 2", tekst: "✏️ Verhaal pagina 2", fotoBeschrijving: "✏️ Beschrijving foto 2" /*, foto: foto("dag-09-2") */ },
      { titel: "✏️ Titel pagina 3", tekst: "✏️ Verhaal pagina 3", fotoBeschrijving: "✏️ Beschrijving foto 3" /*, foto: foto("dag-09-3") */ },
      { titel: "✏️ Titel pagina 4", tekst: "✏️ Verhaal pagina 4", fotoBeschrijving: "✏️ Beschrijving foto 4" /*, foto: foto("dag-09-4") */ },
    ],
  },

  // ───────────── Dag 10 · Reese's ─────────────
  10: {
    template: "liefdesrad",
    titel: "Draai een beetje liefde",
    intro: "Elke uitkomst is een klein gelukje voor jou.",
    vastCadeau: "Reese’s Cups", // Moet exact overeenkomen met de naam van één prijs hieronder. Het rad eindigt altijd hier.
    prijzen: [
      { emoji: "🍫", naam: "Reese’s Cups", beschrijving: "Chocolade met pindakaas. Jouw favoriet!" },
      { emoji: "🫶", naam: "Knuffeltijd", beschrijving: "Een extra lange knuffel. Nergens anders hoeven zijn." },
      { emoji: "🌙", naam: "Avondwandeling", beschrijving: "Hand in hand een ommetje maken, met warme chocolademelk achteraf." },
      { emoji: "🍿", naam: "Filmavond", beschrijving: "Jouw lievelingsfilm, onze favoriete snacks en samen op de bank." },
    ],
  },

  // ───────────── Dag 11 · Experience Factory ─────────────
  11: {
    template: "memoryspel",
    titel: "Twee kaartjes, één herinnering",
    intro: "✏️ Korte intro over jullie dag in de Experience Factory. Draai telkens twee kaartjes om en vind alle paren.",
    paren: [
      { emoji: "🎮", naam: "✏️ Onderdeel 1" },
      { emoji: "🏆", naam: "✏️ Onderdeel 2" },
      { emoji: "😂", naam: "✏️ Onderdeel 3" },
      { emoji: "📸", naam: "✏️ Onderdeel 4" },
      { emoji: "🍕", naam: "✏️ Onderdeel 5" },
      { emoji: "❤️", naam: "✏️ Onderdeel 6" },
    ],
    beloning: "✏️ Alle paren gevonden! Schrijf hier je mooiste herinnering aan de Experience Factory.",
  },

  // ───────────── Dag 12 · Kidibul ─────────────
  12: {
    template: "cadeau",
    titel: "Proost op ons",
    intro: "Tik op het cadeau voor een frisse verrassing.",
    cadeau: {
      emoji: "🧃",
      naam: "Kidibul appel-aardbei",
      beschrijving: "Je favoriete drankje, gewoon omdat je het verdient.",
    },
  },

  // ───────────── Dag 13 · Mechelen ─────────────
  13: {
    template: "speurtocht",
    titel: "Terug naar Mechelen",
    intro: "✏️ Intro. Ze moet op elke plek een code vinden of een vraag over onze dag in Mechelen beantwoorden.",
    stappen: [
      { raadsel: "✏️ Raadsel 1 over een plek in Mechelen", hint: "✏️ Hint 1", code: "CODE1" },
      { raadsel: "✏️ Raadsel 2", hint: "✏️ Hint 2", code: "CODE2" },
      { raadsel: "✏️ Raadsel 3", hint: "✏️ Hint 3", code: "CODE3" },
    ],
    beloning: "✏️ Gevonden! Jullie herinnering aan Mechelen en wat je haar wilt zeggen.",
  },

  // ───────────── Dag 14 · Gerepareerde koptelefoon ─────────────
  14: {
    template: "cadeau",
    titel: "Eindelijk weer jouw muziek",
    intro: "Tik op het cadeau. Er zit iets in waar je al heel lang op hebt gewacht.",
    cadeau: {
      emoji: "🎧",
      naam: "Jouw koptelefoon is hersteld!",
      beschrijving: "Na al die tijd wachten is hij eindelijk weer helemaal in orde. Zet je favoriete muziek maar klaar: vanaf nu klinkt alles weer zoals het hoort.",
    },
  },

  // ───────────── Dag 15 · Reggae Geel ─────────────
  15: {
    template: "muziek",
    titel: "Reggae Geel",
    nummer: "✏️ Titel van het nummer",
    artiest: "✏️ Artiest",
    spotifyLink: "", // ✏️ Plak hier de Spotify-link van het nummer
    boodschap: [
      "✏️ Eerste alinea over jullie dag op Reggae Geel.",
      "✏️ Tweede alinea.",
    ],
  },

  // ───────────── Dag 16 · Reese's ─────────────
  16: {
    template: "kraskaart",
    titel: "Krassen maar!",
    intro: "Onder dit laagje zit iets zoets.",
    verrassing: {
      emoji: "🍫",
      titel: "Nog meer Reese’s Cups",
      beschrijving: "Want je kunt nooit genoeg pindakaas en chocolade hebben.",
    },
  },

  // ───────────── Dag 17 · Afstuderen ─────────────
  17: {
    template: "tijdlijn",
    titel: "Onze weg naar het diploma",
    intro: "✏️ Zet de vijf momenten van vroeger naar later met de pijltjes.",
    // Zet de momenten hieronder in de ECHTE chronologische volgorde. De pagina husselt ze zelf.
    momenten: [
      { emoji: "📚", titel: "✏️ Moment 1", toelichting: "✏️ Wat gebeurde er?" },
      { emoji: "😅", titel: "✏️ Moment 2", toelichting: "✏️ Wat gebeurde er?" },
      { emoji: "📝", titel: "✏️ Moment 3", toelichting: "✏️ Wat gebeurde er?" },
      { emoji: "🎓", titel: "✏️ Moment 4", toelichting: "✏️ Wat gebeurde er?" },
      { emoji: "🥂", titel: "✏️ Moment 5", toelichting: "✏️ Wat gebeurde er?" },
    ],
    beloning: "✏️ Alles op zijn plek. Wat je haar wilt zeggen over jullie diploma's.",
  },

  // ───────────── Dag 18 · Kidibul ─────────────
  18: {
    template: "cadeau",
    titel: "Nog eentje, want het kan",
    intro: "Tik op het cadeau, je weet ondertussen wat er komt.",
    cadeau: {
      emoji: "🥤",
      naam: "Kidibul appel-aardbei",
      beschrijving: "Het laatste blikje van de reeks. Maak er een feestje van!",
    },
  },

  // ───────────── Dag 19 · Halloween Star Wars-cosplay ─────────────
  19: {
    template: "fotopuzzel",
    titel: "Leg onze cosplay weer samen",
    intro: "Tik op twee stukjes om ze te verwisselen. Maak de foto compleet!",
    foto: foto("dag-19"),
    fotoBeschrijving: "✏️ Onze Star Wars-cosplay met Halloween",
    boodschap: "✏️ Jullie herinnering aan Halloween en de cosplay.",
  },

  // ───────────── Dag 20 · Reese's ─────────────
  20: {
    template: "cadeau",
    titel: "Een zoete verrassing",
    intro: "Tik op het cadeau voor een klein moment van pure gelukzaligheid.",
    cadeau: {
      emoji: "🍫",
      naam: "Reese’s Cups",
      beschrijving: "De laatste lading. Delen mag, maar niet moet.",
    },
  },

  // ───────────── Dag 21 · Theater ─────────────
  21: {
    template: "herinnering",
    titel: "✏️ Titel, bv. Samen op het podium",
    datum: "✏️ Datum of periode",
    foto: foto("dag-21"),
    fotoBeschrijving: "✏️ Korte beschrijving van de foto",
    verhaal: [
      "✏️ Eerste alinea over samen toneelspelen.",
      "✏️ Tweede alinea.",
    ],
  },

  // ───────────── Dag 22 · Keizertamarin-adoptie ─────────────
  22: {
    template: "adoptie",
    titel: "Een koninklijke aankondiging",
    intro: `Het hof verzoekt ${naamVanHaar} deze verzegelde akte met de grootste plechtigheid te openen.`,
    foto: "/__l5e/assets-v1/367636a3-d9b7-4a22-b2f0-b18f12feac8a/keizertamarin-portret.jpg",
    fotoBeschrijving: "Een keizertamarin met een lange witte snor, een gouden kroon en een koninklijke mantel",
    diersoort: "Keizertamarin",
    vorstelijkeTitel: "Zijne Snorheid",
    adoptant: naamVanHaar,
    getuige: naamVanJou,
    datum: "✏️ Datum van de adoptie",
    verklaring: `Bij deze wordt plechtig verklaard dat ${naamVanHaar} vanaf vandaag de trotse adoptieouder is van een keizertamarin. Een klein aapje met een grote snor en een onmiskenbaar koninklijke uitstraling.`,
    beloftes: [
      "Ik zal zijn indrukwekkende snor altijd met de nodige eerbied begroeten.",
      "Ik beloof ons geadopteerde aapje een warm plekje in mijn hart te geven.",
      "Ik zal dit bijzondere cadeau koesteren als een symbool van onze liefde.",
    ],
    afsluiting: "Gezegeld met liefde, goedgekeurd door Zijne Snorheid.",
  },

  // ───────────── Dag 23 · Winterland Hasselt ─────────────
  23: {
    template: "herinnering",
    titel: "✏️ Titel, bv. Winterland met jou",
    datum: "✏️ Datum",
    foto: foto("dag-23"),
    fotoBeschrijving: "✏️ Korte beschrijving van de foto",
    verhaal: [
      "✏️ Eerste alinea over Winterland Hasselt.",
      "✏️ Tweede alinea.",
    ],
  },

  // ───────────── Dag 24 · Gouden parelhorloge ─────────────
  24: {
    template: "cadeau",
    titel: "Een klein stukje tijd, voor jou",
    intro: "Tik op het cadeau. Dit is er eentje om te bewaren.",
    cadeau: {
      emoji: "⌚",
      naam: "Een gouden parelhorloge",
      beschrijving: "✏️ Jouw persoonlijke boodschap bij het horloge.",
    },
  },

  // ───────────── Dag 25 · Verrassingsdate ─────────────
  // ⚠️ Zet het woord "fondue" NERGENS op de pagina. Alleen hints.
  25: {
    template: "brief",
    titel: "Een uitnodiging voor jou",
    aanhef: "Lieve schat,",
    alineas: [
      "✏️ Eerste alinea: je laatste woorden bij de kalender.",
      "✏️ Tweede alinea: de uitnodiging, met alleen hints (datum, uur, 'kom met honger', 'trek iets gezelligs aan').",
    ],
    afsluiting: "Voor altijd de jouwe,",
    afzender: "Tibo",
  },
};
