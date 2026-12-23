// Vorm van de inhoud per dag. De vormgeving staat los hiervan in src/components/advent.
export type Herinnering = {
  template: "herinnering";
  titel: string;
  datum: string;
  foto: string;
  fotoBeschrijving: string;
  verhaal: string[];
};

export type Cadeau = {
  template: "cadeau";
  titel: string;
  intro: string;
  cadeau: { emoji: string; naam: string; beschrijving: string };
};

export type SpelVraag = { vraag: string; opties: string[]; juisteAntwoord: number; uitleg?: string };
export type Spel = {
  template: "spel";
  titel: string;
  intro: string;
  vragen: SpelVraag[];
  beloning: string;
};

export type Muziek = {
  template: "muziek";
  titel: string;
  nummer: string;
  artiest: string;
  /** Spotify-link van het nummer, bv. https://open.spotify.com/track/... */
  spotifyLink?: string;
  boodschap: string[];
};

export type Brief = {
  template: "brief";
  titel: string;
  aanhef: string;
  alineas: string[];
  afsluiting: string;
  afzender: string;
};

export type Kraskaart = {
  template: "kraskaart";
  titel: string;
  intro: string;
  verrassing: { emoji: string; titel: string; beschrijving: string };
};

export type Liefdesrad = {
  template: "liefdesrad";
  titel: string;
  intro: string;
  /** Naam van het cadeau waarop het rad altijd eindigt. */
  vastCadeau: string;
  prijzen: { emoji: string; naam: string; beschrijving: string }[];
};
export type Fotopuzzel = {
  template: "fotopuzzel";
  titel: string;
  intro: string;
  foto: string;
  fotoBeschrijving: string;
  boodschap: string;
};
export type Speurtocht = {
  template: "speurtocht";
  titel: string;
  intro: string;
  stappen: { raadsel: string; hint: string; code: string }[];
  beloning: string;
};
export type Vluchtherinnering = {
  template: "vluchtherinnering";
  titel: string;
  maand: string;
  vertrek: string;
  bestemming: string;
  foto?: string;
  verhaal: string[];
};
export type Fotoboek = {
  template: "fotoboek";
  titel: string;
  ondertitel: string;
  paginas: { titel: string; tekst: string; foto?: string; fotoBeschrijving: string }[];
};

export type Adoptie = {
  template: "adoptie";
  titel: string;
  intro: string;
  foto: string;
  fotoBeschrijving: string;
  diersoort: string;
  /** Optioneel: de naam van jullie adoptieaapje. */
  naamDier?: string;
  /** Hints die één voor één verschijnen, vóór de onthulling. */
  aanwijzingen: string[];
  dossiernummer: string;
  adoptant: string;
  getuige: string;
  datum: string;
  verklaring: string;
  beloftes: string[];
  afsluiting: string;
};

export type Memoryspel = {
  template: "memoryspel";
  titel: string;
  intro: string;
  paren: { emoji: string; naam: string }[];
  beloning: string;
};

export type KiesDeur = {
  template: "deuren";
  titel: string;
  intro: string;
  /** Index van de deur met het echte cadeau (0, 1 of 2). */
  juisteDeur: number;
  deuren: { emoji: string; titel: string; beschrijving: string }[];
};

export type Doolhof = {
  template: "doolhof";
  titel: string;
  intro: string;
  /** Rijen van het doolhof: # = muur, . = pad, S = start, E = einde. */
  raster: string[];
  winnaar: string;
  /** Optioneel: een foto die verschijnt als ze het einde bereikt. */
  foto?: string;
  fotoBeschrijving?: string;
};

export type BoterKaasEnEieren = {
  template: "boterkaaseneieren";
  titel: string;
  intro: string;
  jouWint: string;
  tiboWint: string;
  gelijk: string;
};

export type JijOfIk = {
  template: "jijofik";
  titel: string;
  intro: string;
  stellingen: string[];
  afsluiting: string;
};

export type Tijdlijn = {
  template: "tijdlijn";
  titel: string;
  intro: string;
  /** Zet de momenten hier in de juiste chronologische volgorde. */
  momenten: { emoji: string; titel: string; toelichting: string }[];
  beloning: string;
};

export type Fotowolk = {
  template: "fotowolk";
  titel: string;
  intro: string;
  /** Map met de foto's, bv. "/fotos/parijs". De foto's heten 1.jpg, 2.jpg, 3.jpg, … */
  map: string;
  /** Optie A: de echte bestandsnamen in de map, bv. ["IMG_4611.JPEG", "IMG_4612.JPEG"]. De volgorde van de lijst is de volgorde bij het bladeren. */
  bestanden?: string[];
  /** Optioneel: map met kleine voorbeeldversies (zelfde bestandsnamen), bv. "/fotos/Parijs/klein". De wolk toont die; de grote foto laadt pas bij vergroten. */
  miniaturen?: string;
  /** Optie B (zonder lijst): hoeveel foto's er zijn, genummerd 1.jpg t.e.m. aantal. */
  aantal?: number;
  /** Bestandsextensie bij optie B, standaard "jpg". */
  extensie?: string;
  /** Optioneel: een bijschrift per fotonummer, bv. { 3: "Eiffeltoren bij zonsondergang" }. */
  beschrijvingen?: Record<number, string>;
  /** Optioneel: een tekst onder de wolk. */
  verhaal?: string[];
};

/** Een spelletje dat ze moet winnen om een cadeau te openen (zie src/content/spelletjes.ts). */
export type CadeauSpelInhoud = Spel | Memoryspel | Doolhof | Fotopuzzel | Tijdlijn;

export type Simon = {
  template: "simon";
  titel: string;
  intro: string;
  /** Hoeveel rondes ze moet halen om te winnen (standaard 8). */
  rondes?: number;
  /** Hoeveel fouten ze mag maken voor het spel opnieuw begint (standaard 3). */
  levens?: number;
  /** De herinnering die verschijnt als ze wint. */
  herinnering: Herinnering;
};

export type Grijpkraan = {
  template: "grijpkraan";
  titel: string;
  intro: string;
  /** Naam van de knuffel die ze moet vangen. */
  prijsNaam?: string;
  /** Pad naar een afbeelding van de knuffel, bv. "/fotos/piplup.png" (liefst met transparante achtergrond). Zonder afbeelding verschijnt een algemeen pinguïnknuffeltje. */
  prijsFoto?: string;
  /** De herinnering die verschijnt als ze de knuffel heeft gevangen. */
  herinnering: Herinnering;
};

export type DagInhoud = Herinnering | Cadeau | Spel | Muziek | Brief | Kraskaart | Liefdesrad | Fotopuzzel | Speurtocht | Vluchtherinnering | Fotoboek | Adoptie | Memoryspel | KiesDeur | Doolhof | BoterKaasEnEieren | JijOfIk | Tijdlijn | Fotowolk | Simon | Grijpkraan;
