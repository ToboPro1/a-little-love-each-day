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
export const naamVanHaar = "Romy";

const foto = (naam: string) => `/fotos/${naam}.jpg`;

export const kalender: Partial<Record<number, DagInhoud>> = {
  // ───────────── Dag 1 · Ons jubileum bij Vivanda ─────────────
  1: {
    template: "herinnering",
    titel: "Drie jaar samen etentje",
    datum: "9 januari 2026",
    foto: foto("dag-01"),
    fotoBeschrijving: "Knapperd bij Vivanda",
    verhaal: [
      "Mijn eerste favoriete herinnering van het jaar is ons 3 jaar samen etentje bij Vivanda 🥰",
      "Het was een heel gezellige en lekkere avond 😋 Hopelijk gaan we nog heel vaak uit eten de volgende jaren!",
      "Ik hou van jou ❤️",
    ],
  },

  // ───────────── Dag 2 · Kidibul ─────────────
  2: {
    template: "cadeau",
    titel: "Rarara, wat zit er in het cadeautje?",
    intro: "Klik op het cadeautje om het open te maken!",
    cadeau: {
      emoji: "🎁",
      naam: "Maak je cadeautje open",
      beschrijving: "En ontdek wat erin zit...",
    },
  },

  // ───────────── Dag 3 · Gran Canaria ─────────────
  3: {
    template: "vluchtherinnering",
    titel: "Gran Canaria tripje",
    maand: "Januari",
    vertrek: "Thuis",
    bestemming: "Gran Canaria",
    foto: foto("dag-03"),
    verhaal: [
      "Natuurlijk is onze reis naar Gran Canaria een van de mooiste herinneringen van dit jaar!",
      "Konden we maar terug bij Azafran zitten en genieten van de topservice...",
    ],
  },

  // ───────────── Dag 4 · Reese's ─────────────
  4: {
    template: "kraskaart",
    titel: "Ooohhh een kraslotje, wat zou je winnen??",
    intro: "Disclaimer: het is geen geld",
    verrassing: {
      emoji: "🍫",
      titel: "Reese’s Cups",
      beschrijving: "Speciaal voor jou omdat je het zo lekker vindt 😉",
    },
  },

  // ───────────── Dag 5 · Familiequiz ─────────────
  5: {
    template: "spel",
    titel: "Wat weet je nog van de familiequiz?",
    intro: "Hier komen drie vragen over de familiequiz van dit jaar. Veel succes!",
    vragen: [
      {
        vraag: "Wie heb je NIET getekend voor de tekenronde?",
        opties: ["Berre", "Diane", "Stan"],
        juisteAntwoord: 2, // 0 = eerste optie, 1 = tweede, 2 = derde
        uitleg: "Je hebt onze Stan niet getekend omdat je zijn dikke nek niet op het blad kreeg.",
      },
      {
        vraag: "Welk woord moesten ze niet tekenen op de rug?",
        opties: ["Flesje bier", "Zetel", "Boom"],
        juisteAntwoord: 1,
        uitleg: "Ze moesten zetel niet tekenen en je bent een knapperd.",
      },
      {
        vraag: "Wie heeft geen persoonlijke boodschap ingesproken",
        opties: ["Berre", "Romie", "Moemoe"],
        juisteAntwoord: 0,
        uitleg: "Berre wou niet...",
      },
    ],
    beloning: "Proficiat! Alles is juist! Dit is een van mijn favoriete momenten met jou van het afgelopen jaar 😊 Ik ben heel dankbaar dat ik het samen met jou mocht presenteren en ik vond het echt een geweldige avond ❤️",
  },

  // ───────────── Dag 6 · Peelerz ─────────────
  6: {
    template: "deuren",
    titel: "Pick-a-door",
    intro: "Kies een deur en kijk welk cadeautje je krijgt. Je mag zo vaak proberen als je wilt.",
    juisteDeur: 1, // 0, 1 of 2: de deur met het echte cadeau
    deuren: [
      { emoji: "🧦", titel: "Je kous die je voor de zoveelste keer bij mij bent vergeten", beschrijving: "Alsjeblieft." },
      { emoji: "🍬", titel: "Een adventkalender?!", beschrijving: "Doe je pakje maar open..." },
      { emoji: "🧸", titel: "Een heel dikke knuffel", beschrijving: "Van Shimomo" },
    ],
  },

  // ───────────── Dag 7 · Wandeling in Mol ─────────────
  7: {
    template: "doolhof",
    titel: "Doolhof door Mol",
    intro: "Ga met het hartje naar het cadeautje.",
    // # = muur, . = pad, S = start, E = einde. Pas het patroon gerust aan.
    raster: [
      "S......",
      ".#.###.",
      ".#.#...",
      ".###.##",
      "...#...",
      "######.",
      "......E",
    ],
    winnaar: [
      "Dit doolhof was waarschijnlijk makkelijker dan een parkeerplaats vinden 😉 ",
      "Ondanks dat stressmomentje, vond ik de wandeling van Mol een van mijn favoriete herinneringen van dit jaar. ",
      "Ik hou van jou liefie ❤️",
    ],
    foto: foto("dag-07"),
    fotoBeschrijving: "Onze wandeling in Mol",
  },

  // ───────────── Dag 8 · Kidibul ─────────────
  8: {
    template: "cadeau",
    titel: "Dorst gekregen?",
    intro: "Wat zou er deze keer in het cadeautje zitten? 😉",
    cadeau: {
      emoji: "🎁",
      naam: "Open je cadeautje...",
      beschrijving: "Tip: Op 1 been kunt ge nie staan he 🤷",
    },
  },

  // ───────────── Dag 9 · Parijs ─────────────
  9: {
  template: "fotowolk",
  titel: "Onze trip naar Parijs",
  intro: "Een digitaal fotoboek van onze reis naar Parijs ❤️",
  map: "/fotos/Parijs",
  miniaturen: "/fotos/Parijs/klein",
  bestanden: [
  "IMG_4611.JPEG",
  "IMG_4612.JPEG",
  "IMG_4614.JPEG",
  "IMG_4617.JPEG",
  "IMG_4619.JPEG",
  "IMG_4620.JPEG",
  "IMG_4621.JPEG",
  "IMG_4631.JPEG",
  "IMG_4638.JPEG",
  "IMG_4641.JPEG",
  "IMG_4660.JPEG",
  "IMG_4664.JPEG",
  "IMG_4666.JPEG",
  "IMG_4685.JPEG",
  "IMG_4687.JPEG",
  "IMG_4703.JPEG",
  "IMG_4706.JPEG",
  "IMG_4710.JPEG",
  "IMG_4722.JPEG",
  "IMG_4731.JPEG",
  "IMG_4736.JPEG",
  "IMG_4739.JPEG",
  "IMG_4746.JPEG",
  "IMG_4758.JPEG",
  "IMG_4763.JPEG",
  "IMG_4769.JPEG",
  "IMG_4770.JPEG",
  "IMG_4799.JPEG",
  "IMG_4802.JPEG",
  "IMG_4803.JPEG",
  "IMG_4804.JPEG",
  "IMG_4808.JPEG",
  "IMG_4810.JPEG",
  "IMG_4825.JPEG",
  "IMG_4831.JPEG",
  "IMG_4834.JPEG",
  "IMG_4839.JPEG",
  "IMG_4848.JPEG",
  "IMG_4850.JPEG",
  "IMG_4853.JPEG",
  "IMG_4863.JPEG",
  "IMG_4872.JPEG",
  "IMG_4874.JPEG",
  "IMG_4889.JPEG",
  "IMG_4929.JPEG",
  "IMG_4935.JPEG",
  "IMG_4939.JPEG",
  "IMG_4954.JPEG",
  "IMG_4955.JPEG",
  "IMG_4957.JPEG",
  "IMG_4966.JPEG",
  "IMG_4973.JPEG",
  "IMG_4989.JPEG",
  "IMG_4994.JPEG",
  "IMG_5002.JPEG",
  "IMG_5017.JPEG",
  "IMG_5027.JPEG",
  "IMG_5037.JPEG",
  "IMG_5051.JPEG",
  "IMG_5056.JPEG",
  "IMG_5059.JPEG",
  "IMG_5065.JPEG",
  "IMG_5099.JPEG",
  "IMG_5111.JPEG",
  "IMG_5112.JPEG",
  "IMG_5124.JPEG",
  "IMG_5131.JPEG",
  "IMG_5139.JPEG",
  "IMG_5142.JPEG",
  "IMG_5160.JPEG",
  "IMG_5175.JPEG",
  "IMG_5178.JPEG",
  "IMG_5185.JPEG",
  "IMG_5186.JPEG",
  "IMG_5192.JPEG",
  "IMG_5198.JPEG",
  "IMG_5220.JPEG",
  "IMG_5221.JPEG",
  ],
  verhaal: ["Onze trip naar Parijs is een van mijn favoriete herinneringen van dit jaar. We hebben er heel mooie dingen gezien en beleefd en dat ga ik nooit vergeten ❤️"],
},

  // ───────────── Dag 10 · Reese's ─────────────
  10: {
    template: "liefdesrad",
    titel: "Rad van cadeautjes",
    intro: "Draai aan het rad en ontdek welk cadeautje je wint...",
    vastCadeau: "Reese’s Cup", // Moet exact overeenkomen met de naam van één prijs hieronder. Het rad eindigt altijd hier.
    prijzen: [
      { emoji: "⌚", naam: "Een gouden horloge", beschrijving: "Jouw lievelingsfilm, onze favoriete snacks en samen op de bank." },
      { emoji: "💅", naam: "Birth of Venus", beschrijving: "Een extra lange knuffel. Nergens anders hoeven zijn." },
      { emoji: "💸", naam: "1000 euro", beschrijving: "Hand in hand een ommetje maken, met warme chocolademelk achteraf." },
      { emoji: "🍫", naam: "Reese’s Cup", beschrijving: "Wauw! Je hebt de hoofdprijs gewonnen!!!" },
    ],
  },

  // ───────────── Dag 11 · Experience Factory ─────────────
  11: {
  template: "simon",
  titel: "Simon Says",
  intro: "Speel het spelletje net zoals in experience factory 😉",
  rondes: 8, // hoeveel rondes ze moet halen
  levens: 3, // hoeveel fouten ze mag maken
  herinnering: {
    template: "herinnering",
    titel: "Verrassing voor jouw verjaardag",
    datum: "21 juli 2026",
    foto: foto("dag-11"),
    fotoBeschrijving: "Lekker eten in Zorro",
    verhaal: [
      "Je verjaardagszoektocht was ook een van mijn favoriete momenten van dit jaar 😊",
      "Samen vertrekken bij ons thuis en dan eindigen in Antwerpen met lekker eten bij Zorro en heel leuke spelletjes bij experience factory,",
      "dat had je niet verwacht denk ik 😁",
      "Hopelijk vond je het zo leuk als ik ❤️",
    ],
  },
},

// ───────────── Dag 12 · Gerepareerde koptelefoon ─────────────
  12: {
    template: "kraskaart",
    titel: "Its your lucky day!",
    intro: "Krassen maar...",
    verrassing: {
      emoji: "🎵",
      titel: "Je hebt er lang op gewacht...",
      beschrijving: "Open je cadeautje...",
    },
  },
  // ───────────── Dag 13 · Mechelen ─────────────
  13: {
    template: "speurtocht",
    titel: "Verrassingstrip naar Mechelen",
    intro: "Beantwoord de vragen over Mechelen...",
    stappen: [
      { raadsel: "Wat is de bijnaam van de toren in Mechelen?", hint: "Het verschilt 1 letter met de knapste vrouw van de wereld...", code: "Rommy" },
      { raadsel: "Wat heeft Tibo gedronken op de boottocht?", hint: "Het is het bier van Mechelen en tevens een van de bijnamen van Mechelaars...", code: "Maneblusser" },
      { raadsel: "Wat is de kunststijl van het glas in de Wintertuin van de Ursulinen?", hint: "Art ****", code: "Art Deco" },
    ],
    beloning: [
      "Proficiat! Je hebt alles juist beantwoord! ",
      "Ik vond het verrassingstripje naar Mechelen onverwacht en heel leuk. Hopelijk gaan we ooit nog terug om samen de top van de toren te beklimmen 😉",
    ],
    herinnering: {
    template: "herinnering",
    titel: "✏️ Titel, bv. Samen afgestudeerd",
    datum: "✏️ Datum",
    foto: foto("dag-17"), // ✏️ zet je foto in public/fotos/dag-17.jpg
    fotoBeschrijving: "✏️ Korte beschrijving van de foto",
    verhaal: [
      "✏️ Eerste alinea over jullie diploma's.",
      "✏️ Tweede alinea.",
    ],
  },
  },
  
  // ───────────── Dag 14 · Kidibul ─────────────
  14: {
    template: "cadeau",
    titel: "Proost op ons",
    intro: "Tik op het cadeau voor een frisse verrassing.",
    cadeau: {
      emoji: "🎁",
      naam: "Wat zou er in je cadeautje zitten?",
      beschrijving: "Er is maar 1 manier om daar achter te komen...",
    },
  },

  // ───────────── Dag 15 · Reggae Geel ─────────────
  15: {
    template: "herinnering",
    titel: "Reggae Geel",
    datum: "1 augustus 2026",
    foto: foto("dag-15"),
    fotoBeschrijving: "Zatlap op de reggae",
    verhaal: [
      "Ik vond dit jaar op de reggae weer heel plezant!",
      "Samen op stap gaan en buiten kamperen, hopelijk wordt het volgend jaar weer zo leuk!",
      "Ik hou van jou ❤️",
    ],
  },
// ───────────── Dag 16 · Keizertamarin-adoptie ─────────────
    16: {
    template: "adoptie",
    titel: "Een officiële mededeling",
    intro: `Er is een vertrouwelijk dossier op naam van Goossens Romy geregistreerd. Alleen de geadresseerde mag het openen.`,
    foto: "/fotos/Keizertamarin.jpg",
    fotoBeschrijving: "Een keizertamarin met een lange witte snor",
    diersoort: "Keizertamarin",
    // naamDier: "✏️ Naam van jullie adoptieaapje",
    aanwijzingen: [
      "Het achtervolgt je al heel het jaar.",
      "Je hebt het al vaak gezien.",
      "Het heeft een snorretje.",
      "Het lijkt als twee druppels water op jou...",
    ],
    dossiernummer: "K.T.",
    adoptant: "Romy Goossens",
    getuige: "Tibo Opdebeeck",
    datum: "25/12/2026",
    verklaring: `Door dit document te ondertekenen heeft Romy Goossens officieel een keizertamarin geadopteerd. Proficiat!`,
    beloftes: [
      "Ik zal de sprekende gelijkenis tussen een keizertamarin en ik nooit meer ontkennen.",
      "Ik beloof een warm plekje in mijn hart vrij te houden voor mijn adoptieaapje.",
      "Ik zal dit cadeau koesteren als een symbool van onze liefde.",
    ],
    afsluiting: "Officieel goedgekeurd",
  },

  // ───────────── Dag 17 · Kermis ─────────────
  17: {
  template: "grijpkraan",
  titel: "De grijpkraan",
  intro: "Beweeg de kraan en vang piplup",
  prijsNaam: "Piplup",
  prijsFoto: "/fotos/piplup.png",
  herinnering: {
    template: "herinnering",
    titel: "High score met het centjes steken op Zammel kermis",
    datum: "15 augustus 2026",
    foto: foto("dag-17"),
    fotoBeschrijving: "Piplup",
    verhaal: [
      "Een hoogtepunt van dit jaar is de legendarische high score die we samen behaald hebben met het centjes steken!",
      "Nog nooit slaagde ik erin om zowel de twee kaartjes van 5.000 punten als het kaartje van 10.000 punten uit de kast te halen.",
      "Dat resulteerde samen in meer dan 90.000 punten!!! 😱😱",
      "Als kers op de taart kochten we met die punten een piplup knuffel die mij voor altijd zal herinneren aan die geweldige dag 😁",
    ],
  },
},

// ───────────── Dag 18 · Reese's ─────────────
  18: {
    template: "kraskaart",
    titel: "Weer een kraslotje! !",
    intro: "Wat zou eronder zitten?",
    verrassing: {
      emoji: "🍫",
      titel: "Nog een Reese’s Cup!",
      beschrijving: "Want je kunt er nooit genoeg hebben...",
    },
  },
  // ───────────── Dag 19 · Halloween Star Wars-cosplay ─────────────
  19: {
    template: "fotopuzzel",
    titel: "Halloween-puzzel",
    intro: "Tik op twee stukjes om ze te verwisselen en breng Anakin en Luke tot leven!",
    foto: foto("dag-19"),
    fotoBeschrijving: "Star Wars Padel",
    boodschap: "Ik vond het verkleden en padellen met Halloween heel leuk met jou 🥰 Ik ben benieuwd in wat we ons volgend jaar zullen verkleden!",
  },

 
// ───────────── Dag 20 · Verrassingsdate ─────────────
  20: {
    template: "brief",
    titel: "Een uitnodiging voor valentijn",
    aanhef: "Liefste Romy,",
    alineas: [
      "Noteer 14 februari en 17 maart zeker in je agenda...",
      "En zorg ervoor dat je honger hebt 😉",
    ],
    afsluiting: "Met veel kusjes",
    afzender: "Shimomo",
  },

  // ───────────── Dag 21 · Toneel ─────────────
  21: {
    template: "herinnering",
    titel: "Samen toneel spelen",
    datum: "Oktober - ...",
    foto: foto("dag-21"),
    fotoBeschrijving: "Romy is zwanger",
    verhaal: [
      "Ik vind het echt geweldig om samen met jou toneel te kunnen spelen ☺️",
      "Ik kijk al uit naar de voorstellingen!",
    ],
  },
 
    // ───────────── Dag 22 · Kidibul ─────────────
  22: {
    template: "cadeau",
    titel: "Nog eentje, want het kan",
    intro: "Tik op het cadeau, je weet ondertussen wat er komt.",
    cadeau: {
      emoji: "🎁",
      naam: "Wat zou er in je cadeau zitten?",
      beschrijving: "Tip: het is niet de lekkerste smaak...",
    },
  },

  // ───────────── Dag 23 · Winterland Hasselt ─────────────
  23: {
    template: "herinnering",
    titel: "Winterland Hasselt",
    datum: "22 december 2026",
    foto: foto("dag-23"),
    fotoBeschrijving: "Lekkere kaas met brood",
    verhaal: [
      "Dit is mijn laatste favoriete moment van het jaar met jou ❤️ Ik hoop dat we er volgend jaar terug veel mogen beleven 🥰",
      "Het was niet makkelijk om maar 12 momenten te kiezen want ieder moment met jou is geweldig 😉",
      "Ik ben benieuwd welke momenten jij het leukst vond dit jaar 😁",
    ],
  },
 // ───────────── Dag 24 · Reese's ─────────────
  24: {
    template: "cadeau",
    titel: "Een zoete verrassing",
    intro: "Tik op het cadeau voor een klein moment van pure gelukzaligheid.",
    cadeau: {
      emoji: "🍫",
      naam: "Reese’s Cups",
      beschrijving: "Veel plezier met al je cadeautjes!",
    },
  },
  // ───────────── Dag 25 · Gouden parelhorloge ─────────────
  25: {
    template: "cadeau",
    titel: "Een klein stukje tijd, voor jou",
    intro: "Tik op het cadeau. Dit is er eentje om te bewaren.",
    cadeau: {
      emoji: "🎁",
      naam: "Dit had je niet verwacht he? 😉",
      beschrijving: "Doe je allerlaatste cadeautje maar open...",
    },
    },
  };
