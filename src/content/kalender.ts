import type { DagInhoud } from "./types";

/*
 * ✏️  HIER PAS JE DE INHOUD AAN
 * Templates: herinnering, cadeau, spel, muziek, brief, kraskaart,
 * liefdesrad, fotopuzzel, speurtocht, vluchtherinnering, fotoboek, adoptie, memoryspel, deuren, doolhof, boterkaaseneieren, jijofik en tijdlijn.
 * Een dag die hier niet staat, toont een lieve "nog even geduld"-pagina.
 * De dag is bereikbaar via /01, /02 ... /24 (dat is de link voor de NFC-tag).
 */
export const naamVanJou = "Tibo";
export const naamVanHaar = "Lieverd";
const fotoDagEen = "/__l5e/assets-v1/741035e0-669b-4c84-8726-edec2f1ad76a/memory.jpg";

export const kalender: Partial<Record<number, DagInhoud>> = {
  1: {
    template: "herinnering",
    titel: "Onze eerste kerstmarkt",
    datum: "14 december 2024",
    foto: fotoDagEen,
    fotoBeschrijving: "Twee handen met warme chocolademelk tussen de kerstlichtjes",
    verhaal: [
      "Het was veel te koud, je neus was rood en je chocolademelk was na twee minuten al op.",
      "Toch is dit een van mijn liefste avonden ooit. Je lachte om alles, en ik wist het eigenlijk toen al: met jou wil ik nog heel veel winters beleven.",
    ],
  },
  2: {
    template: "cadeau",
    titel: "Een klein pakketje",
    intro: "Tik op het cadeau om het open te maken.",
    cadeau: {
      emoji: "🍝",
      naam: "Etentje bij jouw favoriete Italiaan",
      beschrijving: "Jij kiest de datum, ik regel de rest. Tiramisu inbegrepen.",
    },
  },
  3: {
    template: "spel",
    titel: "Hoe goed ken je ons?",
    intro: "Drie vragen. Haal je ze allemaal, dan wacht er een beloning.",
    vragen: [
      {
        vraag: "Waar hadden we onze allereerste date?",
        opties: ["In de bioscoop", "Op een terrasje", "In het park"],
        juisteAntwoord: 1,
        uitleg: "Met veel te sterke koffie.",
      },
      {
        vraag: "Wat bestel ik altijd als dessert?",
        opties: ["Tiramisu", "Dame blanche", "Niks, ik eet het jouwe op"],
        juisteAntwoord: 2,
      },
      {
        vraag: "Welk liedje zingen we altijd mee in de auto?",
        opties: ["Dancing Queen", "Mr. Brightside", "Africa"],
        juisteAntwoord: 0,
      },
    ],
    beloning: "Je verdient een knuffel van minstens 30 seconden. Vandaag nog in te leveren!",
  },
  4: {
    template: "muziek",
    titel: "Ons liedje",
    nummer: "Perfect",
    artiest: "Ed Sheeran",
    spotifyLink: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
    boodschap: [
      "Elke keer als dit nummer voorbijkomt, denk ik aan die avond in de keuken waarop we gewoon begonnen te dansen.",
      "Zet het even aan, doe je ogen dicht, en dans met me mee, ook al ben ik er nu niet.",
    ],
  },
  // Nieuwe voorbeelden: vervang de teksten, prijzen en speurtochtcodes door jullie eigen inhoud.
  7: {
    template: "liefdesrad",
    titel: "Draai een beetje liefde",
    intro: "Elke uitkomst is een klein gelukje voor jou.",
    vastCadeau: "Ontbijt", // Gebruik exact de naam van een cadeau hieronder.
    prijzen: [
      { emoji: "💆", naam: "Massage", beschrijving: "Een ontspannende massage, met alle tijd voor jou." },
      { emoji: "🍿", naam: "Filmavond", beschrijving: "Jouw lievelingsfilm, onze favoriete snacks en samen op de bank." },
      { emoji: "🥐", naam: "Ontbijt", beschrijving: "Een ontbijt op bed. Jij mag lekker blijven liggen." },
      { emoji: "🍰", naam: "Iets zoets", beschrijving: "Samen een taartje halen, gewoon omdat het kan." },
      { emoji: "🫶", naam: "Knuffeltijd", beschrijving: "Een extra lange knuffel. Nergens anders hoeven zijn." },
      { emoji: "🌙", naam: "Avondwandeling", beschrijving: "Hand in hand een ommetje maken, met warme chocolademelk achteraf." },
    ],
  },
  8: {
    template: "fotopuzzel",
    titel: "Leg ons moment weer samen",
    intro: "Tik op twee stukjes om ze te verwisselen. Maak de foto compleet!",
    foto: fotoDagEen,
    fotoBeschrijving: "De herinneringsfoto van dag 1",
    boodschap: "Met jou vallen alle stukjes op hun plek. ♥",
  },
  9: {
    template: "speurtocht",
    titel: "Volg het spoor van de liefde",
    intro: "Een kleine zoektocht in huis. Vind bij elke plek het briefje met de code. Dit zijn voorbeeldplekken: bank, keukenkast en bed.",
    stappen: [
      { raadsel: "Hier kruipen we dicht bij elkaar als de film begint. Zoek tussen de zachte kussens.", hint: "Neem een kijkje op de bank.", code: "KUSSEN" },
      { raadsel: "Hier wacht iets waaruit je een warme slok kunt nemen.", hint: "Zoek bij de mokken in de keukenkast.", code: "MOK" },
      { raadsel: "Hier eindigt onze dag, warm en dicht bij elkaar.", hint: "Kijk onder het dekentje op het bed.", code: "DEKEN" },
    ],
    beloning: "Gevonden! Je verdient een avond waarop ik je helemaal in de watten leg.",
  },
  10: {
    template: "vluchtherinnering",
    titel: "Terug naar de zon",
    maand: "Januari",
    vertrek: "Thuis",
    bestemming: "Gran Canaria",
    verhaal: ["Mijn favoriete herinnering van januari: samen naar Gran Canaria.", "Hier komt ons persoonlijke verhaal over die reis. Wat wil je van die dagen nooit vergeten?"],
  },
  11: {
    template: "fotoboek",
    titel: "Ons Parijs",
    ondertitel: "Een klein boekje vol grote herinneringen",
    // Voeg per pagina foto: "jouw-foto-url" toe. Zonder foto verschijnt een fotovakje.
    paginas: [
      { titel: "Bonjour, wij twee", tekst: "Hier komt het verhaal van onze aankomst in Parijs.", fotoBeschrijving: "Onze eerste foto in Parijs" },
      { titel: "Verdwalen met jou", tekst: "Hier komt onze herinnering aan het samen rondwandelen.", fotoBeschrijving: "Samen in de straten van Parijs" },
      { titel: "Een moment om te bewaren", tekst: "Hier komt ons favoriete moment van de trip.", fotoBeschrijving: "Onze favoriete Parijse herinnering" },
      { titel: "À bientôt, Parijs", tekst: "Hier komt onze laatste foto en een lieve afsluiting.", fotoBeschrijving: "Een laatste blik op Parijs" },
    ],
  },
  12: {
    template: "adoptie",
    titel: "Een koninklijke aankondiging",
    intro: `Het hof verzoekt ${naamVanHaar} deze verzegelde akte met de grootste plechtigheid te openen.`,
    foto: "/__l5e/assets-v1/367636a3-d9b7-4a22-b2f0-b18f12feac8a/keizertamarin-portret.jpg",
    fotoBeschrijving: "Een keizertamarin met een lange witte snor, een gouden kroon en een koninklijke mantel",
    diersoort: "Keizertamarin",
    vorstelijkeTitel: "Zijne Snorheid",
    adoptant: naamVanHaar,
    getuige: naamVanJou,
    datum: "12 december",
    verklaring: `Bij deze wordt plechtig verklaard dat ${naamVanHaar} vanaf vandaag de trotse adoptieouder is van een keizertamarin. Een klein aapje met een grote snor en een onmiskenbaar koninklijke uitstraling.`,
    beloftes: [
      "Ik zal zijn indrukwekkende snor altijd met de nodige eerbied begroeten.",
      "Ik beloof ons geadopteerde aapje een warm plekje in mijn hart te geven.",
      "Ik zal dit bijzondere cadeau koesteren als een symbool van onze liefde.",
    ],
    afsluiting: "Gezegeld met liefde, goedgekeurd door Zijne Snorheid.",
  },
  13: {
    template: "memoryspel",
    titel: "Twee kaartjes, één herinnering",
    intro: "Sommige dingen horen gewoon bij elkaar. Draai telkens twee kaartjes om en vind alle paren.",
    // Voorbeeldkaartjes: pas de emoji en naam per paar hier aan.
    paren: [
      { emoji: "☕", naam: "Warme chocolademelk" },
      { emoji: "✈️", naam: "Gran Canaria" },
      { emoji: "🗼", naam: "Ons Parijs" },
      { emoji: "🍿", naam: "Filmavond" },
      { emoji: "🥐", naam: "Ontbijt samen" },
      { emoji: "🐒", naam: "Onze keizertamarin" },
    ],
    beloning: "Alle paren gevonden! Mijn favoriete paar blijven wij twee. Tijd voor een extra lange knuffel. ♥",
  },
  // Deze cadeaus kun je vaker terug laten komen: kopieer een blok naar een andere vrije dag.
  14: {
    template: "cadeau",
    titel: "Een bruisend blikje liefde",
    intro: "Tik op het cadeau en ontdek jouw verfrissende verrassing.",
    cadeau: {
      emoji: "🧃",
      naam: "Kidibul aardbei-appel",
      beschrijving: "Een koud blikje Kidibul aardbei-appel, speciaal voor jou. Proost op ons!",
    },
  },
  15: {
    template: "cadeau",
    titel: "Een zoete verrassing",
    intro: "Tik op het cadeau voor een klein moment van pure gelukzaligheid.",
    cadeau: {
      emoji: "🍫",
      naam: "Reese’s Cups",
      beschrijving: "Jouw favoriete combinatie van chocolade en pindakaas. Lekker voor jezelf… maar delen mag als je heel lief kijkt.",
    },
  },
  16: {
    template: "cadeau",
    titel: "Eindelijk weer jouw muziek",
    intro: "Tik op het cadeau. Er zit iets in waar je al heel lang op hebt gewacht.",
    cadeau: {
      emoji: "🎧",
      naam: "Jouw koptelefoon is hersteld!",
      beschrijving: "Na al die tijd wachten is hij eindelijk weer helemaal in orde. Zet je favoriete muziek maar klaar: vanaf nu klinkt alles weer zoals het hoort.",
    },
  },
  17: {
    template: "cadeau",
    titel: "Nóg meer snoepplezier",
    intro: "Tik op het cadeau voor een zoete verrassing die je dag na dag mag ontdekken.",
    cadeau: {
      emoji: "🍬",
      naam: "Een Peelerz-adventskalender",
      beschrijving: "Een eigen adventskalender vol Peelerz-snoepjes, speciaal voor jou. Zo wacht er naast onze kalender nóg een extra zoete verrassing op je.",
    },
  },
  // Nieuwe spelletjes: vervang de teksten, deuren en stellingen door jullie eigen inhoud.
  18: {
    template: "deuren",
    titel: "Drie deuren, één geluk",
    intro: "Kies een deur en kijk wat erachter schuilt. Je mag zo vaak proberen als je wilt.",
    juisteDeur: 1, // Gebruik 0, 1 of 2: dit is de deur met het cadeautje.
    deuren: [
      { emoji: "🧦", titel: "Warme sokken", beschrijving: "Zacht, warm en een beetje grappig. Perfect voor op de bank." },
      { emoji: "🍫", titel: "Jouw favoriete chocolade", beschrijving: "Een reep die je vandaag nog mag opeten. Zonder schuldgevoel." },
      { emoji: "🎬", titel: "Een filmavond naar keuze", beschrijving: "Jij kiest de film, ik regel de dekens en de snacks." },
    ],
  },
  19: {
    template: "doolhof",
    titel: "Volg je hart naar mij",
    intro: "Help het hartje door het doolhof. Tik op de pijltjes of gebruik de pijltjestoetsen.",
    // # = muur, . = pad, S = start, E = einde.
    raster: [
      "S.#....",
      ".#.###.",
      ".#...#.",
      ".####.#",
      ".....#.",
      "####.##",
      "......E",
    ],
    winnaar: "Gevonden! Bij mij is het warm. Kom hier, ik heb een knuffel voor je.",
  },
  20: {
    template: "boterkaaseneieren",
    titel: "Boter-kaas-en-eieren tegen mij",
    intro: "Jij speelt ♥, ik speel ✦. Winnaar kiest vanavond de film.",
    jouWint: "Jij wint! Vanavond kies jij de film. Gefeliciteerd, slimmerik.",
    tiboWint: "Ik win nipt… maar jij mag de film kiezen. Om het eerlijk te houden.",
    gelijk: "Gelijkspel. Dan kiezen we samen, en dat is eigenlijk het beste resultaat.",
  },
  21: {
    template: "jijofik",
    titel: "Jij of ik?",
    intro: "Eerlijk zijn is de halve pret. Tik bij elke stelling op wie het meest is.",
    stellingen: [
      "Wie slaapt er het lekkerst uit?",
      "Wie maakt de beste pannenkoeken?",
      "Wie begint de langste discussie over een film?",
      "Wie kijkt het verst vooruit?",
      "Wie houdt het meest van ons?",
    ],
    afsluiting: "Hoe het ook zit: samen zijn we het beste team.",
  },
  22: {
    template: "tijdlijn",
    titel: "Ons verhaal, stukje voor stukje",
    intro: "Wat kwam eerst? Zet de vijf momenten van vroeger naar later met de pijltjes. Dit zijn voorbeeldmomenten, nog niet ons echte verhaal.",
    // Vervang deze voorbeelden en zet ze hier in de echte chronologische volgorde.
    momenten: [
      { emoji: "💬", titel: "Het eerste berichtje", toelichting: "Hier komt het verhaal van ons eerste contact." },
      { emoji: "☕", titel: "Onze eerste date", toelichting: "Hier komt jullie herinnering aan die eerste afspraak." },
      { emoji: "💋", titel: "Onze eerste kus", toelichting: "Hier komt het verhaal van dat bijzondere moment." },
      { emoji: "✈️", titel: "Onze eerste reis samen", toelichting: "Hier komt jullie eerste gezamenlijke avontuur." },
      { emoji: "🎄", titel: "Onze eerste kerst samen", toelichting: "Hier komt jullie warme kerstherinnering." },
    ],
    beloning: "Alles op zijn plek. Het mooiste hoofdstuk? Dat schrijven we nog samen. ♥",
  },
  6: {
    template: "kraskaart",
    titel: "Een beetje geluk, speciaal voor jou",
    intro: "Wat zou er onder dit laagje liefde zitten?",
    verrassing: {
      emoji: "🍿",
      titel: "Een filmavond met z’n twee",
      beschrijving: "Jij kiest de film, ik zorg voor de snacks en een warm dekentje. Vanavond is helemaal van ons.",
    },
  },
  5: {
    template: "brief",
    titel: "Een brief voor jou",
    aanhef: "Lieve schat,",
    alineas: [
      "Ik wilde je iets zeggen wat ik misschien te weinig zeg: dank je wel. Voor je geduld, je slechte grapjes en de manier waarop je me altijd laat voelen dat ik thuis ben.",
      "Deze kalender is mijn manier om je 24 dagen lang een beetje te verwennen. Elke dag een klein stukje van ons.",
    ],
    afsluiting: "Voor altijd de jouwe,",
    afzender: "Tibo",
  },
};
