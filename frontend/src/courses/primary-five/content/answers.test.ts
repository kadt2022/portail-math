import { describe, expect, it } from "vitest";

import { columnCalcResult, type Exercise } from "../exercises/exercise-types";
import { sameDecimal } from "../number-words";
import { ANSWER_CHECKS } from "./answer-checks";
import { PRIMARY_FIVE_EVALUATION_CONTENT, PRIMARY_FIVE_LESSON_CONTENT } from "./index";

// Chaque réponse numérique enregistrée est recalculée ici par une expression
// écrite indépendamment (voir answer-checks.ts) : une faute de frappe dans
// une réponse ou dans un calcul fait échouer le test.

const EXERCISES = new Map<string, Exercise>(
  [
    ...Object.values(PRIMARY_FIVE_LESSON_CONTENT).flatMap((lesson) => [
      lesson.manipulate,
      lesson.practice,
      lesson.reflect,
      lesson.play,
      lesson.check,
    ]),
    ...Object.values(PRIMARY_FIVE_EVALUATION_CONTENT).flatMap((evaluation) => evaluation.items),
  ].map((step) => [step.exercise.id, step.exercise]),
);

function storedAnswer(exercise: Exercise, field: number | null): number {
  switch (exercise.kind) {
    case "numeric-question":
      return exercise.answer;
    case "measure-question":
      return exercise.fields[field ?? 0].answer;
    case "column-calc":
      return columnCalcResult(exercise);
    default:
      throw new Error(`${exercise.id} n'a pas de réponse numérique`);
  }
}

describe("Réponses numériques de la 5e primaire", () => {
  it("vérifie toutes les réponses numériques et toutes les opérations posées", () => {
    const checked = new Set(ANSWER_CHECKS.map(([id]) => id));
    for (const exercise of EXERCISES.values()) {
      if (["numeric-question", "measure-question", "column-calc"].includes(exercise.kind)) {
        expect(checked.has(exercise.id), exercise.id).toBe(true);
      }
    }
  });

  it.each(ANSWER_CHECKS)("%s (case %s) vaut %s", (id, field, expected, compute) => {
    const exercise = EXERCISES.get(id);
    expect(exercise, id).toBeDefined();
    expect(sameDecimal(compute(), expected)).toBe(true);
    expect(sameDecimal(storedAnswer(exercise!, field), expected)).toBe(true);
  });
});
