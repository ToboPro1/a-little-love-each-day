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
  vorstelijkeTitel: string;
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

export type DagInhoud = Herinnering | Cadeau | Spel | Muziek | Brief | Kraskaart | Liefdesrad | Fotopuzzel | Speurtocht | Vluchtherinnering | Fotoboek | Adoptie | Memoryspel;
