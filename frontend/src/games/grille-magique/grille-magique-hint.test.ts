import { describe, expect, it } from "vitest";

import {
  applyMove,
  canMoveTile,
  createInitialState,
  generateGridSpec,
  NEIGHBORS,
  placeCardAndValidate,
  type GameState,
  type GridSpec,
} from "./grille-magique-engine";
import { getHint } from "./grille-magique-hint";

const easy = generateGridSpec("facile", () => 0);
const medium = generateGridSpec("moyen", seededRng(3));

function seededRng(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/** Le joueur erre au hasard pendant `moves` déplacements : un état bloqué quelconque, mais toujours jouable. */
function wander(state: GameState, moves: number, rng: () => number): GameState {
  let current = state;
  for (let i = 0; i < moves; i++) {
    const blank = current.tiles.indexOf(null);
    const options = NEIGHBORS[blank].filter((index) => current.tiles[index] !== null);
    current = applyMove(current, options[Math.floor(rng() * options.length)]);
  }
  return current;
}

/** Suit l'indice à chaque étape jusqu'à la grille finale, puis pose la carte. Renvoie le nombre de coups joués. */
function followHints(start: GameState, spec: GridSpec): { moves: number; won: boolean } {
  let state = start;
  for (let moves = 0; moves < 60; moves++) {
    const hint = getHint(state, spec);
    if (hint.kind === "center") {
      return { moves, won: placeCardAndValidate(state, spec).result.valid };
    }
    if (hint.kind !== "move") {
      return { moves, won: false };
    }
    state = applyMove(state, hint.index);
  }
  return { moves: 60, won: false };
}

describe("indice des Tuiles logiques", () => {
  it("désigne une tuile qui peut glisser tout de suite et la case vide où elle va, sans toucher à la partie", () => {
    const state = createInitialState(easy, () => 0);
    const before = JSON.stringify(state);
    const hint = getHint(state, easy);
    expect(JSON.stringify(state)).toBe(before);
    expect(hint.kind).toBe("move");
    if (hint.kind === "move") {
      expect(state.tiles[hint.index]).toBe(hint.value);
      expect(canMoveTile(state, hint.index)).toBe(true);
      const blank = state.tiles.indexOf(null);
      expect(hint.row).toBe(Math.floor(blank / 3) + 1);
      expect(hint.col).toBe((blank % 3) + 1);
    }
  });

  it("annonce de poser la carte quand la grille est juste et la case vide au centre", () => {
    const solved: GameState = {
      tiles: easy.canonicalTiles.map((value, index) => (index === 4 ? null : value)),
      cardRevealed: false,
      moves: 0,
      status: "playing",
    };
    expect(getHint(solved, easy)).toEqual({ kind: "center" });
  });

  it("mène à la victoire à chaque étape depuis la grille de départ, en facile comme en moyen", () => {
    for (const spec of [easy, medium]) {
      for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
        const start = createInitialState(spec, seededRng(seed));
        const { won } = followHints(start, spec);
        expect(won).toBe(true);
      }
    }
  });

  it("mène à la victoire depuis n'importe quel état bloqué, même après de longs détours du joueur", { timeout: 30_000 }, () => {
    for (const spec of [easy, medium]) {
      for (const seed of [11, 12, 13, 14, 15, 16]) {
        const rng = seededRng(seed);
        const lost = wander(createInitialState(spec, rng), 40 + Math.floor(rng() * 200), rng);
        const { won, moves } = followHints(lost, spec);
        expect(won).toBe(true);
        expect(moves).toBeLessThan(40);
      }
    }
  });

  it("ne tourne jamais en rond : chaque coup désigné rapproche d'un coup de la fin", () => {
    const rng = seededRng(99);
    const lost = wander(createInitialState(medium, rng), 150, rng);
    const lengths: number[] = [];
    let state = lost;
    for (let step = 0; step < 60; step++) {
      const hint = getHint(state, medium);
      if (hint.kind !== "move") break;
      lengths.push(followHints(state, medium).moves);
      state = applyMove(state, hint.index);
    }
    for (let i = 1; i < lengths.length; i++) {
      expect(lengths[i]).toBe(lengths[i - 1] - 1);
    }
  });

  it("répond vite même depuis un état très mélangé", () => {
    const rng = seededRng(5);
    const lost = wander(createInitialState(medium, rng), 400, rng);
    const started = Date.now();
    getHint(lost, medium);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  it("répond « terminé » après une victoire", () => {
    expect(getHint({ tiles: [...easy.canonicalTiles], cardRevealed: true, moves: 3, status: "won" }, easy)).toEqual({ kind: "done" });
  });
});
