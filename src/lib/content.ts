/** Facts that are the same in every language. */

/** Ceremony start: 19 Sept 2027, 18:15 in Athens (UTC+3). */
export const WEDDING_DATE_UTC = Date.UTC(2027, 8, 19, 15, 15, 0);

export const VENUE = {
  name: "Ktima Aeithales · Κτήμα Αειθαλές",
  shortName: "Ktima Aeithales, Keratea",
  mapsUrl: "https://maps.app.goo.gl/QUEfmUZiGTuRmvnh9",
  coordinates: "37.820403, 23.967568",
};

export const PLAYLIST_URL = "https://open.spotify.com/playlist/2vHxxsjs1ZgLvyVSNs2CsB?si=726c85d977f74518";

export const BANK_ACCOUNTS = {
  greece: { holder: "VASILIKI BELI · ΒΑΣΙΛΙΚΗ ΜΠΕΛΗ", iban: "GR86 0110 0760 0000 0760 0299 551" },
  international: { holder: "MODESTAS MARKEVICIUS", iban: "LT74 3250 0095 9608 0406" },
};

export const SWATCHES = [
  { key: "champagne", hex: "#E7D3AE" },
  { key: "sage", hex: "#A9B595" },
  { key: "olive", hex: "#6B7341" },
  { key: "lemon", hex: "#F3E39B" },
  { key: "beige", hex: "#D8C6AE" },
] as const;

/** Order and anchors of the sections in the menu. */
export const SECTIONS = ["day", "location", "travel", "dress", "faq"] as const;
export type SectionKey = (typeof SECTIONS)[number];
