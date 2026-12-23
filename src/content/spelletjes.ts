import type { CadeauSpelInhoud } from "./types";

/*
 * ✏️  SPELLETJES BIJ DE CADEAUTJES
 *
 * Op de dagen hieronder krijgt ze eerst een spelletje. Pas als ze wint, opent het cadeau.
 * Het cadeau zelf (tekst, emoji, naam) blijft gewoon staan in kalender.ts: hier staat alleen het spelletje.
 * Staat een dag niet in deze lijst, dan opent het cadeau meteen. Verwijder een dag hier om het spelletje weg te halen.
 *
 *  Dag  2 Kidibul     → memoryspel      Dag 14 Koptelefoon → tijdlijn
 *  Dag  6 Kidibul     → doolhof         Dag 18 Kidibul     → quiz
 *  Dag 12 Kidibul     → fotopuzzel      Dag 20 Reese's     → memoryspel
 *                                       Dag 24 Horloge     → quiz
 *
 * Moet het een ander soort spel zijn? Alle spellen uit de templates kunnen: spel (quiz), memoryspel, doolhof, fotopuzzel, tijdlijn.
 */
export const spelletjes: Partial<Record<number, CadeauSpelInhoud>> = {
  // ───────────── Dag 2 · Kidibul ─────────────
  2: {
    template: "memoryspel",
    titel: "Speel memory en win je cadeau!",
    intro: "Draai twee kaartjes om en vind alle paren, dan krijg je je cadeautje!",
    paren: [
      { emoji: "🍎", naam: "Appel" },
      { emoji: "🍓", naam: "Aardbei" },
      { emoji: "🍾", naam: "Champagne" },
      { emoji: "❤️", naam: "Ik hou van jou" },
    ],
    beloning: "Proficiat, je hebt gewonnen! Tobo zal nu je cadeau overhandigen...",
  },

  // ───────────── Dag 8 · Kidibul ─────────────
  8: {
    template: "doolhof",
    titel: "Vind de uitgang",
    intro: "Help het hartje door het doolhof. Tik op de pijltjes of gebruik de pijltjestoetsen.",
    // # = muur, . = pad, S = start, E = einde
    raster: [
      "S#.....",
      ".#.###.",
      ".#...#.",
      ".###.#.",
      "...#.#.",
      "##.#.#.",
      ".....#E",
    ],
    winnaar: "Uitgang gevonden!",
  },


  // ───────────── Dag 12 · Gerepareerde koptelefoon ─────────────
  12: {
    template: "tijdlijn",
    titel: "Repareer de koptelefoon",
    intro: "Zet de stappen van de reparatie in de juiste volgorde. Dan klinkt de muziek weer.",
    // ✏️ Pas de stappen aan zodat ze kloppen met hoe jij hem echt hebt gerepareerd. Zet ze in de ECHTE volgorde, de pagina husselt ze zelf.
    momenten: [
      { emoji: "🔇", titel: "Het geluid valt weg", toelichting: "✏️ Wat ging er mis?" },
      { emoji: "🪛", titel: "Alles wordt uit elkaar geschroefd", toelichting: "✏️ Wat kwam je tegen?" },
      { emoji: "🔍", titel: "De oorzaak wordt gevonden", toelichting: "✏️ Wat was het probleem?" },
      { emoji: "🛠️", titel: "De reparatie", toelichting: "✏️ Wat heb je gedaan?" },
      { emoji: "🎶", titel: "De eerste noten klinken weer", toelichting: "✏️ Hoe voelde dat?" },
    ],
    beloning: "Gerepareerd! Alles staat weer op zijn plek.",
  },

   // ───────────── Dag 14 · Kidibul ─────────────
  14: {
    template: "fotopuzzel",
    titel: "Maak de foto compleet!",
    intro: "Tik op twee stukjes om ze te verwisselen. Maak de foto compleet om je cadeau te verdienen...",
    foto: "/fotos/dag-14.jpg",
    fotoBeschrijving: "De mol watchparty",
    boodschap: "Goed gedaan!",
  },
  // ───────────── Dag 22 · Kidibul ─────────────
  22: {
    template: "spel",
    titel: "Hoe goed ken je Theo?",
    intro: "Beantwoord alle vragen juist om je cadeau te verdienen. Je mag het zo vaak proberen als je wilt.",
    vragen: [
      {
        vraag: "Wat is mijn lievelingssnack?",
        opties: ["M&M's", "Romy Goossens", "Chocolade chips"],
        juisteAntwoord: 1,
      },
      {
        vraag: "Welke kidibulsmaak vind ik het lekkerst?",
        opties: ["Appel", "Appel-aardbei", "Appel-kers"],
        juisteAntwoord: 0,
      },
      {
        vraag: "Hoeveel houd ik van jou?",
        opties: ["Veel", "Heel veel", "Super mega ontzettend geweldig heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel heel veel!!!!!!!!"],
        juisteAntwoord: 2,
      },
    ],
    beloning: "Alles juist!",
  },

  // ───────────── Dag 24 · Reese's ─────────────
  24: {
    template: "memoryspel",
    titel: "Je laatste cadeau",
    intro: "Speel nog een laatste spelletje voor je cadeau",
    paren: [
      { emoji: "🍫", naam: "Chocolade" },
      { emoji: "🥜", naam: "Pindakaas" },
      { emoji: "🧡", naam: "Oranje" },
      { emoji: "😋", naam: "Lekker" },
      { emoji: "🤤", naam: "Romy is heet" },
      { emoji: "❤️", naam: "Knapperd" },
    ],
    beloning: "Goed gedaan!",
  },

  // ───────────── Dag 25 · Gouden parelhorloge ─────────────
  25: {
    template: "spel",
    titel: "Hoe goed heb je je cadeaus onthouden?",
    intro: "Beantwoord alle vragen juist om je laatste cadeau te bemachtigen...",
    vragen: [
      {
        vraag: "Welk cadeau heb je NIET gekregen?",
        opties: ["Kidibul", "Reese's cups", "Pralines"],
        juisteAntwoord: 2,
      },
      {
        vraag: "Welke herinnering zat NIET in de adventkalender??",
        opties: ["Experience factory", "Je proclamatie", "De kermis"],
        juisteAntwoord: 1,
      },
      {
        vraag: "Van wie hou je het meeste?",
        opties: ["Je pas geadopteerde keizertamarin", "Kidibul", "Tibo"],
        juisteAntwoord: 2,
      },
    ],
    beloning: "Alles juist! Je krijgt nu je laatste cadeau...",
  },
};
