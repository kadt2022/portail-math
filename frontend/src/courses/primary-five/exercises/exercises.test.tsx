import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { loadCourseNamespaces } from "../../../i18n/course-namespaces";
import { i18next } from "../../../i18n/i18n";
import type { Exercise } from "./exercise-types";
import { InteractiveExercise } from "./InteractiveExercise";

beforeAll(() => loadCourseNamespaces(["primaryFive"]));

function renderExercise(exercise: Exercise) {
  const onValidated = vi.fn();
  render(
    <InteractiveExercise
      exercise={exercise}
      titleKey="content.common.title.practice"
      instructionKey="content.common.instruction.numeric"
      hintKey="content.u05l03.practice.hint"
      strongHintKey="content.u05l03.practice.strongHint"
      completed={false}
      onValidated={onValidated}
    />,
  );
  return onValidated;
}

const validate = () => fireEvent.click(screen.getByRole("button", { name: "Vérifier ma réponse" }));

describe("Exercices de la 5e primaire", () => {
  beforeEach(async () => {
    await i18next.changeLanguage("fr");
  });

  afterEach(() => cleanup());

  it("refuse une réponse vide ou illisible, puis accepte « 0,07 »", () => {
    const onValidated = renderExercise({ kind: "numeric-question", id: "t1", promptKey: "content.u05l01.reflect.prompt", answer: 0.07 });
    validate();
    expect(onValidated).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("textbox", { name: "Ma réponse" }), { target: { value: "0,7" } });
    validate();
    expect(onValidated).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("textbox", { name: "Ma réponse" }), { target: { value: "0,07" } });
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });

  it("exige un nombre strictement entre les bornes", () => {
    const onValidated = renderExercise({ kind: "number-in-range", id: "t2", min: 4.2, max: 4.3 });
    const input = screen.getByRole("textbox", { name: "Ma réponse" });
    fireEvent.change(input, { target: { value: "4,3" } });
    validate();
    expect(onValidated).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "4,27" } });
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });

  it("accepte une case de minutes laissée vide quand la réponse est 0", () => {
    const onValidated = renderExercise({
      kind: "measure-question",
      id: "t3",
      promptKey: "content.u07l03.play.prompt",
      fields: [
        { unitKey: "content.common.unit.h", answer: 11 },
        { unitKey: "content.common.unit.min", answer: 0 },
      ],
    });
    fireEvent.change(screen.getByRole("textbox", { name: "Ma réponse en h" }), { target: { value: "10" } });
    validate();
    expect(onValidated).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("textbox", { name: "Ma réponse en h" }), { target: { value: "11" } });
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });

  it("vérifie le résultat d'une opération posée chiffre par chiffre", () => {
    const onValidated = renderExercise({ kind: "column-calc", id: "t4", operation: "-", operands: [100000, 47856] });
    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(6);
    "052143".split("").forEach((digit, index) => fireEvent.change(inputs[index], { target: { value: digit } }));
    validate();
    expect(onValidated).not.toHaveBeenCalled();
    fireEvent.change(inputs[5], { target: { value: "4" } });
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });

  it("bloque le pion sur un obstacle", () => {
    renderExercise({ kind: "grid-route", id: "t5", columns: 4, rows: 3, start: [0, 0], target: [3, 0], obstacles: [[1, 0]] });
    fireEvent.click(screen.getByRole("button", { name: "→ Droite" }));
    expect(screen.getByText("Position (0, 0) · déplacements : 0")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "↑ Haut" }));
    expect(screen.getByText("Position (0, 1) · déplacements : 1")).toBeInTheDocument();
  });

  it("refuse des étapes dans le désordre", () => {
    const keys = ["content.u02l04.manipulate.s0", "content.u02l04.manipulate.s1", "content.u02l04.manipulate.s2"];
    const onValidated = renderExercise({ kind: "step-order", id: "t6", stepKeys: keys });
    const label = (key: string) => i18next.t(key, { ns: "primaryFive" });
    fireEvent.click(screen.getByRole("button", { name: label(keys[1]) }));
    fireEvent.click(screen.getByRole("button", { name: label(keys[0]) }));
    fireEvent.click(screen.getByRole("button", { name: label(keys[2]) }));
    validate();
    expect(onValidated).not.toHaveBeenCalled();
  });

  it("ne donne pas le nombre de parts quand le trouver est la question", () => {
    const onValidated = renderExercise({ kind: "fraction-shade", id: "t8", parts: 8, shaded: 6, hideTarget: true });
    expect(screen.queryByText("Colorie 6 parts sur 8")).not.toBeInTheDocument();
    for (let part = 1; part <= 6; part += 1) fireEvent.click(screen.getByRole("button", { name: `Part ${part}` }));
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });

  it("forme un nombre à six chiffres avec les compteurs CM à U", () => {
    const onValidated = renderExercise({ kind: "place-value-build", id: "t7", targets: [300005], maxDigit: 9 });
    expect(screen.getByText(/^Forme le nombre 300\s005$/)).toBeInTheDocument();
    for (let i = 0; i < 3; i += 1) fireEvent.click(screen.getByRole("button", { name: "Ajouter un compteur à CM" }));
    for (let i = 0; i < 5; i += 1) fireEvent.click(screen.getByRole("button", { name: "Ajouter un compteur à U" }));
    validate();
    expect(onValidated).toHaveBeenCalledTimes(1);
  });
});
