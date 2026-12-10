/*
 * ✈️  ONZE REIZEN
 * Voeg een nieuwe bestemming toe door een regel te kopiëren en aan te passen.
 * kaart: "belgie" (kaart van België) of "wereld" (wereldkaart).
 * lat/lng: de coördinaten. Tip: klik met rechts op de plek in Google Maps, dan zie je ze bovenaan.
 */
export type Reis = {
  naam: string;
  wanneer: string;
  kaart: "belgie" | "wereld";
  lat: number;
  lng: number;
  notitie?: string;
};

export const reizen: Reis[] = [
  { naam: "Brugge", wanneer: "Maart 2024", kaart: "belgie", lat: 51.2093, lng: 3.2247, notitie: "Bootje op de reien en veel te veel wafels." },
  { naam: "Durbuy", wanneer: "Juli 2024", kaart: "belgie", lat: 50.3527, lng: 5.4561, notitie: "Kajakken op de Ourthe." },
  { naam: "De Panne", wanneer: "Augustus 2025", kaart: "belgie", lat: 51.0997, lng: 2.5925 },
  { naam: "Parijs", wanneer: "Februari 2025", kaart: "wereld", lat: 48.8566, lng: 2.3522, notitie: "Croissants bij zonsopgang." },
  { naam: "Rome", wanneer: "Mei 2025", kaart: "wereld", lat: 41.9028, lng: 12.4964 },
  { naam: "Lissabon", wanneer: "Oktober 2025", kaart: "wereld", lat: 38.7223, lng: -9.1393, notitie: "Tram 28 en pastéis de nata." },
];
