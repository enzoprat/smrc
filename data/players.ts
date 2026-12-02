/**
 * Effectifs des équipes. Données dans players.json (éditable depuis l'admin via commit GitHub).
 * Chaque joueur est rattaché à une équipe via son `team` (slug d'équipe).
 */
import data from "./players.json";

export type Player = {
  id: string;
  team: string; // slug d'équipe (voir data/teams.ts)
  name: string;
  position: string;
  age?: string | number; // saisi en texte depuis l'admin (chaîne vide si non renseigné)
  image?: string;
};

export const players: Player[] = data as Player[];

/**
 * Ordre d'affichage des joueurs par poste (du pilier à l'arrière).
 * On repère chaque poste par un mot-clé distinctif, insensible aux
 * accents, à la casse et au singulier/pluriel ("Troisième ligne",
 * "Troisièmes lignes"… tombent tous sur "troisieme").
 */
const POSITION_ORDER: string[][] = [
  ["pilier"], // Pilier
  ["talonneur"], // Talonneur
  ["seconde", "deuxieme"], // Seconde ligne / Deuxième ligne
  ["troisieme"], // Troisième ligne
  ["melee"], // Demi de mêlée
  ["ouverture"], // Demi d'ouverture
  ["centre"], // Centre
  ["ailier"], // Ailier
  ["arriere"], // Arrière
];

function normalizePosition(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, ""); // retire les accents
}

function positionRank(position: string): number {
  const n = normalizePosition(position ?? "");
  const i = POSITION_ORDER.findIndex((keys) => keys.some((key) => n.includes(key)));
  // Poste inconnu ou non renseigné : placé en fin de liste.
  return i === -1 ? POSITION_ORDER.length : i;
}

export function playersByTeam(slug: string): Player[] {
  return players
    .filter((p) => p.team === slug)
    .sort((a, b) => positionRank(a.position) - positionRank(b.position));
}
