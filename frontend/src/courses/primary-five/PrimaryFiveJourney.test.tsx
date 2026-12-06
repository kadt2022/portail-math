import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { AppRouter } from "../../app/AppRouter";
import { preloadRoutes } from "../../app/LazyRoute";
import { i18next } from "../../i18n/i18n";
import { getModuleItems } from "../course-engine/course-model";
import { resetSessionCourseProgress } from "../course-engine/useCourseProgress";
import { PRIMARY_FIVE_MODULES, lessonPath } from "./course-catalogue";
import { PRIMARY_FIVE_EVALUATION_CONTENT, PRIMARY_FIVE_LESSON_CONTENT } from "./content";
import type { ExerciseStepContent, LessonContent } from "./content/lesson-content";
import { solveExercise } from "./test-support/solve-exercise";

// Parcours complet par l'interface : chaque leçon, chaque évaluation et le
// grand bilan sont joués du début à la fin, comme un enfant le ferait. Toute
// réponse enregistrée doit être acceptée et toute étape doit avancer.

beforeAll(() => preloadRoutes());

const t = (key: string) => i18next.t(key, { ns: "primaryFive", lng: "fr" });

const LESSON_EXERCISE_STEPS: Record<string, (content: LessonContent) => ExerciseStepContent> = {
  manipulate: (content) => content.manipulate,
  practice: (content) => content.practice,
  reflect: (content) => content.reflect,
  play: (content) => content.play,
  check: (content) => content.check,
};

const ITEMS = PRIMARY_FIVE_MODULES.flatMap((module) =>
  getModuleItems(module).map((item) => ({ module, item })),
);

describe("Parcours complet de 5e primaire", () => {
  beforeEach(async () => {
    cleanup();
    resetSessionCourseProgress();
    localStorage.clear();
    await i18next.changeLanguage("fr");
  });

  afterEach(() => cleanup());

  it.each(ITEMS.map(({ module, item }) => [item.id, module.id, item] as const))(
    "%s se termine en répondant juste à chaque étape",
    (itemId, moduleId, item) => {
      window.history.pushState({}, "", `/app${lessonPath(moduleId, itemId)}`);
      render(<AppRouter />);
      const lesson = PRIMARY_FIVE_LESSON_CONTENT[itemId];
      const evaluation = PRIMARY_FIVE_EVALUATION_CONTENT[itemId];

      item.steps.forEach((step, index) => {
        const last = index === item.steps.length - 1;
        if (step.kind === "assess") {
          fireEvent.click(screen.getByRole("radio", { name: t("blocks.assess.options.alone") }));
          fireEvent.click(screen.getByRole("button", { name: t("blocks.assess.confirm") }));
          return;
        }
        const exerciseStep = evaluation
          ? evaluation.items[index]
          : LESSON_EXERCISE_STEPS[step.kind]?.(lesson);
        if (!exerciseStep) {
          fireEvent.click(screen.getByRole("button", { name: t("blocks.confirmContinue") }));
          return;
        }
        solveExercise(exerciseStep.exercise);
        expect(screen.getByText(t("activity.success")), `${itemId} étape ${index + 1}`).toBeInTheDocument();
        const nextLabel = last ? (evaluation ? t("lesson.finishEvaluation") : t("lesson.finish")) : t("lesson.continue");
        fireEvent.click(screen.getByRole("button", { name: new RegExp(nextLabel) }));
      });

      const doneTitle = item.kind === "evaluation" ? t("lessonComplete.evaluationTitle") : t("lessonComplete.title");
      expect(screen.getByRole("heading", { level: 1, name: doneTitle })).toBeInTheDocument();
    },
  );
});
