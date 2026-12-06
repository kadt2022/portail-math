import { beforeAll, describe, expect, it } from "vitest";

import { i18next } from "../../../i18n/i18n";
import { loadCourseNamespaces } from "../../../i18n/course-namespaces";
import { PRIMARY_FIVE_FINAL_ASSESSMENT_ID, PRIMARY_FIVE_FINAL_QUESTION_COUNT, PRIMARY_FIVE_MODULES } from "../course-catalogue";
import { columnCalcResult, gridRouteReachable, type Exercise } from "../exercises/exercise-types";
import type { ExerciseStepContent, LessonContent } from "./lesson-content";
import { PRIMARY_FIVE_EVALUATION_CONTENT, PRIMARY_FIVE_LESSON_CONTENT } from "./index";

beforeAll(() => loadCourseNamespaces(["primaryFive"]));

function collectKeys(value: unknown, keys: Set<string>) {
  if (typeof value === "string") {
    if (value.startsWith("content.") || value.startsWith("exercise.")) keys.add(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectKeys(item, keys));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectKeys(item, keys));
  }
}

function lessonSteps(content: LessonContent): ExerciseStepContent[] {
  return [content.manipulate, content.practice, content.reflect, content.play, content.check];
}

const ALL_STEPS: { label: string; step: ExerciseStepContent }[] = [
  ...Object.entries(PRIMARY_FIVE_LESSON_CONTENT).flatMap(([id, content]) =>
    lessonSteps(content).map((step, index) => ({ label: `${id}#${index}`, step })),
  ),
  ...Object.entries(PRIMARY_FIVE_EVALUATION_CONTENT).flatMap(([id, content]) =>
    content.items.map((step, index) => ({ label: `${id}#q${index + 1}`, step })),
  ),
];

function checkExercise(exercise: Exercise) {
  switch (exercise.kind) {
    case "text-choice":
      expect(exercise.choiceKeys.length).toBeGreaterThanOrEqual(2);
      expect(exercise.answerIndex).toBeGreaterThanOrEqual(0);
      expect(exercise.answerIndex).toBeLessThan(exercise.choiceKeys.length);
      expect(new Set(exercise.choiceKeys.map((key) => i18next.t(key, { ns: "primaryFive", lng: "fr" }))).size).toBe(
        exercise.choiceKeys.length,
      );
      break;
    case "numeric-question":
      expect(Number.isFinite(exercise.answer)).toBe(true);
      if (exercise.choices) {
        expect(exercise.choices).toContain(exercise.answer);
        expect(new Set(exercise.choices).size).toBe(exercise.choices.length);
      }
      break;
    case "number-in-range":
      expect(exercise.max).toBeGreaterThan(exercise.min);
      break;
    case "measure-question":
      expect(exercise.fields.length).toBeGreaterThanOrEqual(2);
      exercise.fields.forEach((field) => expect(Number.isInteger(field.answer)).toBe(true));
      break;
    case "column-calc": {
      const result = columnCalcResult(exercise);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(Number.isInteger(result)).toBe(true);
      // Sept chiffres au plus : le champ réponse tient sur un petit téléphone.
      expect(String(result).length).toBeLessThanOrEqual(7);
      break;
    }
    case "place-value-build":
      exercise.targets.forEach((target) => {
        expect(target).toBeGreaterThanOrEqual(0);
        expect(target).toBeLessThan(1_000_000);
      });
      break;
    case "fraction-shade":
      expect(exercise.shaded).toBeGreaterThanOrEqual(1);
      expect(exercise.shaded).toBeLessThanOrEqual(exercise.parts);
      break;
    case "grid-route":
      for (const [column, row] of [exercise.start, exercise.target]) {
        expect(column).toBeGreaterThanOrEqual(0);
        expect(column).toBeLessThan(exercise.columns);
        expect(row).toBeGreaterThanOrEqual(0);
        expect(row).toBeLessThan(exercise.rows);
      }
      expect(gridRouteReachable(exercise)).toBe(true);
      break;
    case "step-order":
      expect(exercise.stepKeys.length).toBeGreaterThanOrEqual(3);
      break;
    case "number-order":
      expect(new Set(exercise.values).size).toBe(exercise.values.length);
      break;
    case "number-words-match":
      exercise.items.forEach((item) => {
        expect(item.distractors).not.toContain(item.value);
        expect(new Set(item.distractors).size).toBe(item.distractors.length);
      });
      break;
    default:
      break;
  }
}

describe("Contenu du parcours de 5e primaire", () => {
  it("fournit un contenu pour les 40 leçons, les 10 évaluations et le grand bilan", () => {
    for (const module of PRIMARY_FIVE_MODULES) {
      for (const lesson of module.lessons) {
        expect(PRIMARY_FIVE_LESSON_CONTENT[lesson.id], lesson.id).toBeDefined();
      }
      expect(PRIMARY_FIVE_EVALUATION_CONTENT[module.evaluation.id], module.evaluation.id).toBeDefined();
      expect(PRIMARY_FIVE_EVALUATION_CONTENT[module.evaluation.id].items).toHaveLength(4);
    }
    expect(Object.keys(PRIMARY_FIVE_LESSON_CONTENT)).toHaveLength(40);
    expect(Object.keys(PRIMARY_FIVE_EVALUATION_CONTENT)).toHaveLength(11);
    expect(PRIMARY_FIVE_EVALUATION_CONTENT[PRIMARY_FIVE_FINAL_ASSESSMENT_ID].items).toHaveLength(PRIMARY_FIVE_FINAL_QUESTION_COUNT);
  });

  it("aligne chaque étape d'évaluation du catalogue sur une question", () => {
    for (const module of PRIMARY_FIVE_MODULES) {
      for (const item of [module.evaluation, ...(module.finalEvaluation ? [module.finalEvaluation] : [])]) {
        const practiceSteps = item.steps.filter((step) => step.kind === "practice");
        expect(practiceSteps).toHaveLength(PRIMARY_FIVE_EVALUATION_CONTENT[item.id].items.length);
        expect(item.steps.at(-1)?.kind).toBe("assess");
      }
    }
  });

  it("définit chaque texte utilisé en français et en anglais, sans valeur vide", () => {
    const keys = new Set<string>();
    collectKeys(PRIMARY_FIVE_LESSON_CONTENT, keys);
    collectKeys(PRIMARY_FIVE_EVALUATION_CONTENT, keys);
    for (const module of PRIMARY_FIVE_MODULES) {
      keys.add(module.titleKey);
      module.lessons.forEach((lesson) => keys.add(lesson.titleKey));
      keys.add(module.evaluation.titleKey);
      if (module.finalEvaluation) keys.add(module.finalEvaluation.titleKey);
    }

    expect(keys.size).toBeGreaterThan(900);
    const missing: string[] = [];
    for (const key of keys) {
      for (const lng of ["fr", "en"]) {
        const value: unknown = i18next.t(key, { ns: "primaryFive", lng, returnObjects: true });
        const empty = Array.isArray(value) ? value.length === 0 : typeof value !== "string" || value.trim() === "";
        if (!i18next.exists(key, { lng, ns: "primaryFive" }) || empty) missing.push(`${lng}:${key}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("garde la même structure de textes en français et en anglais", () => {
    const paths = (tree: unknown, prefix = ""): string[] =>
      typeof tree === "object" && tree !== null && !Array.isArray(tree)
        ? Object.entries(tree).flatMap(([key, child]) => paths(child, prefix ? `${prefix}.${key}` : key))
        : [prefix];
    const fr = paths(i18next.getResourceBundle("fr", "primaryFive")).sort();
    const en = paths(i18next.getResourceBundle("en", "primaryFive")).sort();
    expect(en).toEqual(fr);
  });

  it("garde des exercices cohérents et réalisables", () => {
    expect(ALL_STEPS.length).toBe(40 * 5 + 10 * 4 + PRIMARY_FIVE_FINAL_QUESTION_COUNT);
    for (const { label, step } of ALL_STEPS) {
      expect(() => checkExercise(step.exercise), label).not.toThrow();
    }
  });

  it("donne un identifiant unique à chaque exercice", () => {
    const ids = ALL_STEPS.map(({ step }) => step.exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("ne place pas toujours la bonne réponse au même endroit", () => {
    const positions = ALL_STEPS.flatMap(({ step }) => (step.exercise.kind === "text-choice" ? [step.exercise.answerIndex] : []));
    for (const position of [0, 1, 2]) {
      expect(positions.filter((candidate) => candidate === position).length).toBeGreaterThan(positions.length / 6);
    }
  });

  it("varie les formes d'exercice dans chaque unité", () => {
    for (const module of PRIMARY_FIVE_MODULES) {
      const kinds = new Set(
        module.lessons.flatMap((lesson) => lessonSteps(PRIMARY_FIVE_LESSON_CONTENT[lesson.id]).map((step) => step.exercise.kind)),
      );
      expect(kinds.size, module.id).toBeGreaterThanOrEqual(2);
    }
  });
});
