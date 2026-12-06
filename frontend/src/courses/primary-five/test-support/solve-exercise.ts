import { fireEvent, screen, within } from "@testing-library/react";

import { i18next } from "../../../i18n/i18n";
import { formatNumber, numberToWordsFr } from "../number-words";
import { columnCalcResult, type Exercise, type GridRouteExercise } from "../exercises/exercise-types";

// Résout un exercice de la 5e primaire par l'interface, comme un enfant :
// les actions passent par les boutons et les champs visibles (rôles et noms
// accessibles), jamais par l'état interne des composants. Sert au test de
// parcours complet (toutes les leçons, évaluations et le grand bilan).

const t = (key: string, options?: Record<string, unknown>) => i18next.t(key, { ns: "primaryFive", lng: "fr", ...options });
const fr = (value: number) => formatNumber(value, "fr");

function clickButton(name: string | RegExp) {
  fireEvent.click(screen.getByRole("button", { name }));
}

function typeInto(element: HTMLElement, value: string) {
  fireEvent.change(element, { target: { value } });
}

function routeTo(exercise: GridRouteExercise): string[] {
  const blocked = new Set((exercise.obstacles ?? []).map(([c, r]) => `${c},${r}`));
  const start = `${exercise.start[0]},${exercise.start[1]}`;
  const previous = new Map<string, [string, string] | null>([[start, null]]);
  const queue: [number, number][] = [[exercise.start[0], exercise.start[1]]];
  const moves: [string, number, number][] = [["up", 0, 1], ["down", 0, -1], ["left", -1, 0], ["right", 1, 0]];
  while (queue.length > 0) {
    const [c, r] = queue.shift()!;
    for (const [direction, dx, dy] of moves) {
      const nc = c + dx;
      const nr = r + dy;
      const key = `${nc},${nr}`;
      if (nc < 0 || nr < 0 || nc >= exercise.columns || nr >= exercise.rows || blocked.has(key) || previous.has(key)) continue;
      previous.set(key, [`${c},${r}`, direction]);
      queue.push([nc, nr]);
    }
  }
  const path: string[] = [];
  let cursor = `${exercise.target[0]},${exercise.target[1]}`;
  while (previous.get(cursor)) {
    const [from, direction] = previous.get(cursor)!;
    path.unshift(direction);
    cursor = from;
  }
  return path;
}

const PLACES = [
  ["cm", 100000],
  ["dm", 10000],
  ["um", 1000],
  ["c", 100],
  ["d", 10],
  ["u", 1],
] as const;

export function solveExercise(exercise: Exercise) {
  const validate = () => clickButton(t("activity.validate"));
  switch (exercise.kind) {
    case "numeric-question":
      if (exercise.choices) {
        clickButton(formatNumber(exercise.answer, "fr", exercise.minimumDecimals));
      } else {
        typeInto(screen.getByRole("textbox", { name: t("exercise.numeric.answerLabel") }), fr(exercise.answer));
      }
      validate();
      return;
    case "number-in-range":
      typeInto(screen.getByRole("textbox", { name: t("exercise.numeric.answerLabel") }), fr((exercise.min + exercise.max) / 2));
      validate();
      return;
    case "text-choice":
      clickButton(t(exercise.choiceKeys[exercise.answerIndex]));
      validate();
      return;
    case "measure-question":
      exercise.fields.forEach((field) => {
        typeInto(
          screen.getByRole("textbox", { name: t("exercise.measure.fieldLabel", { unit: t(field.unitKey) }) }),
          String(field.answer),
        );
      });
      validate();
      return;
    case "fraction-shade":
      for (let part = 1; part <= exercise.shaded; part += 1) {
        clickButton(t("exercise.fraction.part", { number: part }));
      }
      validate();
      return;
    case "column-calc": {
      const group = screen.getByRole("group", { name: /^Opération posée/ });
      const inputs = within(group).getAllByRole("textbox");
      const digits = String(columnCalcResult(exercise)).padStart(inputs.length, " ").split("");
      inputs.forEach((input, index) => {
        if (digits[index].trim()) typeInto(input, digits[index]);
      });
      validate();
      return;
    }
    case "grid-route":
      routeTo(exercise).forEach((direction) => clickButton(t(`exercise.grid.${direction}`)));
      validate();
      return;
    case "step-order":
      exercise.stepKeys.forEach((key) => clickButton(t(key)));
      validate();
      return;
    case "place-value-build":
      exercise.targets.forEach((target) => {
        let remainder = target;
        for (const [key, divisor] of PLACES) {
          const digit = Math.floor(remainder / divisor);
          remainder %= divisor;
          const label = t("exercise.placeValue.increase", { label: t(`exercise.placeValue.${key}`) });
          for (let count = 0; count < digit; count += 1) clickButton(label);
        }
        validate();
      });
      return;
    case "number-words-match":
      exercise.items.forEach((item) => {
        clickButton(item.direction === "digits-to-words" ? numberToWordsFr(item.value) : fr(item.value));
        validate();
      });
      return;
    case "compare-numbers":
      exercise.items.forEach((item) => {
        const label = item.left < item.right ? "less" : item.left > item.right ? "greater" : "equal";
        clickButton(t(`exercise.compare.symbolLabel.${label}`));
        validate();
      });
      return;
    case "number-order": {
      const sorted = [...exercise.values].sort((a, b) => a - b);
      const ordered = exercise.direction === "ascending" ? sorted : sorted.reverse();
      ordered.forEach((value) => clickButton(t("exercise.order.pick", { number: fr(value) })));
      validate();
      return;
    }
    case "sequence-fill":
      throw new Error("sequence-fill n'est pas utilisé en 5e primaire");
    default:
      throw new Error(`Exercice inconnu : ${JSON.stringify(exercise)}`);
  }
}
