import type { DagInhoud } from "./types";

/*
 * ✏️  HIER PAS JE DE INHOUD AAN
 * Elke dag (1 t/m 24) krijgt één template: "herinnering", "cadeau", "spel", "muziek", "brief" of "kraskaart".
 * Een dag die hier niet staat, toont een lieve "nog even geduld"-pagina.
 * De dag is bereikbaar via /01, /02 ... /24 (dat is de link voor de NFC-tag).
 */
export const naamVanJou = "Tibo";
export const naamVanHaar = "Lieverd";

export const kalender: Partial<Record<number, DagInhoud>> = {
  1: {
    template: "herinnering",
    titel: "Onze eerste kerstmarkt",
    datum: "14 december 2024",
    foto: "/__l5e/assets-v1/741035e0-669b-4c84-8726-edec2f1ad76a/memory.jpg",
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
