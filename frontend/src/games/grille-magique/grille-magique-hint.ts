// Indice des Tuiles logiques : aide d'interface, sans effet sur les règles ni sur le score.
// Il cherche le plus court chemin vers une grille gagnante (case vide au centre et toutes les opérations justes) depuis
// l'état réel du joueur, quel qu'il soit, puis désigne le premier coup de ce chemin : suivre l'indice à chaque étape
// mène donc toujours à la solution, sans tourner en rond. Toute position atteinte par des déplacements légaux depuis la
// grille de départ est résoluble (les déplacements sont réversibles), donc un chemin existe toujours.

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

// Une position est codée en un entier à 9 chiffres (0 = case vide) : une table de recherche suffit pour explorer les
// 181 440 positions possibles en quelques dizaines de millisecondes.
function encode(tiles: readonly Cell[]): number {
  let code = 0;
  for (let i = 8; i >= 0; i--) {
    code = code * 10 + (tiles[i] ?? 0);
  }
  return code;
}

function decode(code: number): Cell[] {
  const tiles: Cell[] = [];
  let rest = code;
  for (let i = 0; i < 9; i++) {
    const digit = rest % 10;
    tiles.push(digit === 0 ? null : digit);
    rest = (rest - digit) / 10;
  }
  return tiles;
}

function isSolved(tiles: Cell[], gridSpec: GridSpec): boolean {
  if (tiles[CENTER_INDEX] !== null) {
    return false;
  }
  const state: GameState = { tiles, cardRevealed: false, moves: 0, status: "playing" };
  return canPlaceCard(state) && placeCardAndValidate(state, gridSpec).result.valid;
}

/** Premier coup (case de la tuile à glisser) du plus court chemin vers une grille gagnante, ou null s'il n'y en a pas. */
function firstMoveToSolution(start: Cell[], gridSpec: GridSpec): number | null {
  const startCode = encode(start);
  // Pour chaque position vue : son parent et la case de la tuile déplacée pour y arriver (parent * 16 + case).
  const seen = new Map<number, number>([[startCode, -1]]);
  let frontier = [startCode];
  while (frontier.length > 0) {
    const next: number[] = [];
    for (const code of frontier) {
      const tiles = decode(code);
      const blank = tiles.indexOf(null);
      for (const neighbour of NEIGHBORS[blank]) {
        const moved = [...tiles];
        moved[blank] = moved[neighbour];
        moved[neighbour] = null;
        const movedCode = encode(moved);
        if (seen.has(movedCode)) {
          continue;
        }
        seen.set(movedCode, code * 16 + neighbour);
        if (isSolved(moved, gridSpec)) {
          // On remonte jusqu'au premier pas, celui qui part de la position du joueur.
          let current = movedCode;
          while (true) {
            const link = seen.get(current) as number;
            const parent = Math.floor(link / 16);
            if (parent === startCode) {
              return link % 16;
            }
            current = parent;
          }
        }
        next.push(movedCode);
      }
    }
    frontier = next;
  }
  return null;
}

export function getHint(state: GameState, gridSpec: GridSpec): Hint {
  if (state.status === "won") {
    return { kind: "done" };
  }
  if (isSolved(state.tiles, gridSpec)) {
    return { kind: "center" };
  }
  const blank = state.tiles.indexOf(null);
  const index = firstMoveToSolution(state.tiles, gridSpec);
  if (index === null) {
    // Ne devrait jamais arriver (toute grille jouée est résoluble) : on retombe sur un voisin de la case vide.
    const fallback = NEIGHBORS[blank].find((candidate) => state.tiles[candidate] !== null) ?? NEIGHBORS[blank][0];
    return { kind: "move", index: fallback, value: state.tiles[fallback] as number, row: Math.floor(blank / 3) + 1, col: (blank % 3) + 1 };
  }
  return { kind: "move", index, value: state.tiles[index] as number, row: Math.floor(blank / 3) + 1, col: (blank % 3) + 1 };
}
