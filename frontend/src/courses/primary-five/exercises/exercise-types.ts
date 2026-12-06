import type {
  Comparator,
  CompareNumbersExercise,
  NumberOrderExercise,
  NumberWordsDirection,
  NumberWordsMatchExercise,
  SequenceFillExercise,
} from "../../components/exercise-kit/shared-exercise-types";

export type {
  Comparator,
  CompareNumbersExercise,
  NumberOrderExercise,
  NumberWordsDirection,
  NumberWordsMatchExercise,
  SequenceFillExercise,
};

// Modèle de données des exercices interactifs de la 5e primaire. Les formes
// communes (comparer, ranger, mots ↔ chiffres, suite) viennent du kit
// d'exercices partagé (`../../components/exercise-kit/`). Les formes
// propres à ce niveau sont définies ici : nombres à virgule, mesures en
// plusieurs unités, fractions, opérations posées à six chiffres, repérage.
// Aucun composant de leçon ne code en dur un nombre ou une consigne : il
// interprète l'un de ces types via <InteractiveExercise>.

// Six rangs, de la centaine de mille à l'unité (nombres jusqu'au million).
export interface PlaceValueBuildExercise {
  kind: "place-value-build";
  id: string;
  targets: readonly number[];
  maxDigit: number;
}

// Question à réponse numérique, entière ou décimale. L'enfant peut taper
// « 6,35 » ou « 6.35 », avec ou sans espace entre les milliers.
export interface NumericQuestionExercise {
  kind: "numeric-question";
  id: string;
  promptKey: string;
  promptValues?: Record<string, number | string>;
  answer: number;
  choices?: readonly number[];
  // Unité écrite à côté de la réponse (FC, cm, kg...). Clé i18n.
  unitKey?: string;
  // Nombre minimal de décimales à l'affichage des choix (montants en FC).
  minimumDecimals?: number;
  visual?: ExerciseVisual;
}

// Trouver un nombre strictement compris entre deux bornes (entiers ou décimaux).
export interface NumberInRangeExercise {
  kind: "number-in-range";
  id: string;
  min: number;
  max: number;
}

// Question à réponse rédigée (opération à choisir, figure, explication...).
// Les libellés des choix sont des clés i18n.
export interface TextChoiceExercise {
  kind: "text-choice";
  id: string;
  promptKey: string;
  promptValues?: Record<string, number | string>;
  choiceKeys: readonly string[];
  answerIndex: number;
  visual?: ExerciseVisual;
}

// Mesure complexe ou durée : une case par unité (« 7 km 250 m »,
// « 2 h 35 min », « 3 L 250 mL »). Toutes les réponses sont des entiers.
export interface MeasureQuestionExercise {
  kind: "measure-question";
  id: string;
  promptKey: string;
  promptValues?: Record<string, number | string>;
  fields: readonly { unitKey: string; answer: number }[];
}

// Bande de `parts` parts égales dont l'enfant colorie `shaded` parts.
// `hideTarget` masque « Colorie 6 parts sur 8 » quand trouver ce nombre est
// justement la question (« colorie la même longueur que 3/4 »).
export interface FractionShadeExercise {
  kind: "fraction-shade";
  id: string;
  parts: number;
  shaded: number;
  hideTarget?: boolean;
}

// Opération posée : additions de plusieurs termes, soustraction ou
// multiplication de deux nombres. L'enfant écrit le résultat chiffre par
// chiffre, des unités vers la gauche.
export interface ColumnCalcExercise {
  kind: "column-calc";
  id: string;
  operation: "+" | "-" | "x";
  operands: readonly number[];
}

// Quadrillage : l'enfant guide un pion de `start` à `target` avec des flèches.
// (0, 0) est en bas à gauche ; la première coordonnée est la colonne. Les
// cases `obstacles` ne peuvent pas être traversées.
export interface GridRouteExercise {
  kind: "grid-route";
  id: string;
  columns: number;
  rows: number;
  start: readonly [number, number];
  target: readonly [number, number];
  obstacles?: readonly (readonly [number, number])[];
}

// Remettre des étapes écrites dans l'ordre (clés i18n données dans l'ordre juste).
export interface StepOrderExercise {
  kind: "step-order";
  id: string;
  stepKeys: readonly string[];
}

// Illustrations réutilisables : aucune ne contient de texte en dur, tout ce
// qui se lit passe par des clés i18n (voir ExerciseVisual.tsx).
export type ExerciseVisual =
  | { kind: "fraction-bars"; bars: readonly { parts: number; shaded: number }[] }
  | { kind: "shape"; shape: ShapeName }
  | { kind: "table"; headerKeys: readonly string[]; rows: readonly (readonly (string | number)[])[] }
  | { kind: "bar-chart"; labelKeys: readonly string[]; values: readonly number[]; unitValue: number }
  | { kind: "number-line"; from: number; to: number; step: number; marks: readonly number[] };

export type ShapeName =
  | "square"
  | "rectangle"
  | "isosceles-triangle"
  | "right-triangle"
  | "trapezoid"
  | "rhombus"
  | "circle"
  | "cube"
  | "cuboid"
  | "cylinder"
  | "cone"
  | "cube-net"
  | "broken-net";

export type Exercise =
  | PlaceValueBuildExercise
  | NumberWordsMatchExercise
  | CompareNumbersExercise
  | SequenceFillExercise
  | NumberOrderExercise
  | NumericQuestionExercise
  | NumberInRangeExercise
  | TextChoiceExercise
  | MeasureQuestionExercise
  | FractionShadeExercise
  | ColumnCalcExercise
  | GridRouteExercise
  | StepOrderExercise;

// Props communes à tous les widgets d'exercice (voir ActivityShell) : chacun
// n'ajoute que la forme précise de son propre `exercise`.
export interface ExerciseWidgetProps<TExercise extends Exercise> {
  exercise: TExercise;
  titleKey: string;
  instructionKey: string;
  hintKey: string;
  strongHintKey: string;
  completed: boolean;
  onValidated: () => void;
}

// Résultat attendu d'une opération posée (utilisé par le widget et par les tests).
export function columnCalcResult(exercise: Pick<ColumnCalcExercise, "operation" | "operands">): number {
  const [first, ...rest] = exercise.operands;
  if (exercise.operation === "+") return exercise.operands.reduce((sum, value) => sum + value, 0);
  if (exercise.operation === "-") return rest.reduce((difference, value) => difference - value, first);
  return exercise.operands.reduce((product, value) => product * value, 1);
}

// Coordonnées qu'atteint un trajet sans traverser d'obstacle (recherche en
// largeur) : sert aux tests pour garantir qu'un quadrillage est faisable.
export function gridRouteReachable(exercise: GridRouteExercise): boolean {
  const blocked = new Set((exercise.obstacles ?? []).map(([column, row]) => `${column},${row}`));
  const seen = new Set([`${exercise.start[0]},${exercise.start[1]}`]);
  const queue: [number, number][] = [[exercise.start[0], exercise.start[1]]];
  while (queue.length > 0) {
    const [column, row] = queue.shift()!;
    if (column === exercise.target[0] && row === exercise.target[1]) return true;
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]] as const) {
      const next: [number, number] = [column + dx, row + dy];
      const key = `${next[0]},${next[1]}`;
      if (
        next[0] < 0 || next[0] >= exercise.columns || next[1] < 0 || next[1] >= exercise.rows ||
        blocked.has(key) || seen.has(key)
      ) {
        continue;
      }
      seen.add(key);
      queue.push(next);
    }
  }
  return false;
}
