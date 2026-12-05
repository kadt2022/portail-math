// Indice des Tuiles logiques : aide d'interface, sans effet sur les règles ni sur le score.
// Il connaît, pour chaque position possible de la grille, le nombre de coups qui la séparent d'une grille gagnante
// (case vide au centre et toutes les opérations justes), puis désigne un coup qui rapproche d'un cran. Suivre l'indice à
// chaque étape mène donc toujours à la solution, depuis n'importe quel état, sans tourner en rond. Toute position atteinte
// par des déplacements légaux depuis la grille de départ est résoluble (les déplacements sont réversibles).
//
// La table des distances est construite une seule fois par grille (environ 180 000 positions) puis réutilisée : le premier
// indice d'une partie prend une fraction de seconde, les suivants sont instantanés.

import {
  CENTER_INDEX,
  NEIGHBORS,
  canPlaceCard,
  placeCardAndValidate,
  type Cell,
  type GameState,
  type GridSpec,
} from "./grille-magique-engine";

export type Hint =
  /** Le prochain coup : la tuile désignée glisse dans la case vide, dont on donne la ligne et la colonne (1 à 3). */
  | { kind: "move"; index: number; value: number; row: number; col: number }
  /** La grille est juste et la case vide est au centre : il reste à poser la carte. */
  | { kind: "center" }
  /** La partie est terminée. */
  | { kind: "done" };

// Une position est codée en un entier à 9 chiffres : le chiffre de la case i vaut la tuile qui s'y trouve (0 = case vide).
const POW = [1, 10, 100, 1000, 10_000, 100_000, 1_000_000, 10_000_000, 100_000_000];

function digitAt(code: number, index: number): number {
  return Math.floor(code / POW[index]) % 10;
}

function encode(tiles: readonly Cell[]): number {
  let code = 0;
  for (let i = 0; i < 9; i++) {
    code += (tiles[i] ?? 0) * POW[i];
  }
  return code;
}

function decode(code: number): Cell[] {
  return Array.from({ length: 9 }, (_, i) => digitAt(code, i) || null);
}

function blankOf(code: number): number {
  for (let i = 0; i < 9; i++) {
    if (digitAt(code, i) === 0) return i;
  }
  return -1;
}

/** Code de la position obtenue en glissant la tuile de la case `from` dans la case vide `blank`. */
function slide(code: number, from: number, blank: number): number {
  const value = digitAt(code, from);
  return code - value * POW[from] + value * POW[blank];
}

function isSolved(tiles: Cell[], gridSpec: GridSpec): boolean {
  if (tiles[CENTER_INDEX] !== null) {
    return false;
  }
  const state: GameState = { tiles, cardRevealed: false, moves: 0, status: "playing" };
  return canPlaceCard(state) && placeCardAndValidate(state, gridSpec).result.valid;
}

const distanceTables = new WeakMap<GridSpec, Map<number, number>>();

/** Distance (en coups) de chaque position jouable à la grille gagnante la plus proche. */
function distancesFor(gridSpec: GridSpec): Map<number, number> {
  const cached = distanceTables.get(gridSpec);
  if (cached) {
    return cached;
  }

  // 1. Toutes les positions atteignables depuis la grille résolue, et celles qui sont gagnantes.
  const seed = encode(gridSpec.canonicalTiles.map((value, index) => (index === CENTER_INDEX ? null : value)));
  const reachable = new Set<number>([seed]);
  const queue = [seed];
  const goals: number[] = [];
  for (let head = 0; head < queue.length; head++) {
    const code = queue[head];
    const blank = blankOf(code);
    if (blank === CENTER_INDEX && isSolved(decode(code), gridSpec)) {
      goals.push(code);
    }
    for (const neighbour of NEIGHBORS[blank]) {
      const next = slide(code, neighbour, blank);
      if (!reachable.has(next)) {
        reachable.add(next);
        queue.push(next);
      }
    }
  }

  // 2. Parcours à partir de toutes les grilles gagnantes à la fois : on obtient la distance de chaque position.
  const distances = new Map<number, number>(goals.map((code) => [code, 0]));
  const frontier = [...goals];
  for (let head = 0; head < frontier.length; head++) {
    const code = frontier[head];
    const distance = distances.get(code) as number;
    const blank = blankOf(code);
    for (const neighbour of NEIGHBORS[blank]) {
      const next = slide(code, neighbour, blank);
      if (!distances.has(next)) {
        distances.set(next, distance + 1);
        frontier.push(next);
      }
    }
  }

  distanceTables.set(gridSpec, distances);
  return distances;
}

export function getHint(state: GameState, gridSpec: GridSpec): Hint {
  if (state.status === "won") {
    return { kind: "done" };
  }
  const code = encode(state.tiles);
  const blank = state.tiles.indexOf(null);
  const distances = distancesFor(gridSpec);
  const distance = distances.get(code);
  if (distance === 0) {
    return { kind: "center" };
  }

  // Le coup qui rapproche d'un cran de la grille gagnante ; à défaut (position hors table, ce qui ne devrait pas arriver),
  // n'importe quelle tuile voisine de la case vide.
  const movable = NEIGHBORS[blank].filter((candidate) => state.tiles[candidate] !== null);
  const index = movable.find((candidate) => distance !== undefined && distances.get(slide(code, candidate, blank)) === distance - 1) ?? movable[0];
  return { kind: "move", index, value: state.tiles[index] as number, row: Math.floor(blank / 3) + 1, col: (blank % 3) + 1 };
}
