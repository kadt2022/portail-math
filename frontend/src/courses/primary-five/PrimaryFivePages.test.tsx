import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { AppRouter } from "../../app/AppRouter";
import { PRIMARY_COURSES } from "../../app/course-navigation";
import { preloadRoutes } from "../../app/LazyRoute";
import { i18next } from "../../i18n/i18n";
import { completeLearningStep, createEmptyCourseProgress } from "../course-engine/course-progress";
import { resetSessionCourseProgress, setSessionCourseProgress } from "../course-engine/useCourseProgress";
import { PRIMARY_FIVE_COURSE, PRIMARY_FIVE_MODULES } from "./course-catalogue";

beforeAll(() => preloadRoutes());

function renderAt(path: string) {
  window.history.pushState({}, "", path);
  return render(<AppRouter />);
}

const LESSON_ONE = "/app/apprentissages/primaire/5/mathematiques/modules/MATH-5P-U01/lecons/MATH-5P-U01-L01";

describe("Pages du parcours de 5e primaire", () => {
  beforeEach(async () => {
    cleanup();
    resetSessionCourseProgress();
    localStorage.clear();
    await i18next.changeLanguage("fr");
  });

  afterEach(() => cleanup());

  it("est un niveau disponible dans la navigation des cours", () => {
    expect(PRIMARY_COURSES.find((course) => course.level === 5)?.availability).toBe("available");
  });

  it("affiche les 10 modules, tous ouverts, sur 40 leçons", () => {
    renderAt("/app/apprentissages/primaire/5/mathematiques");

    expect(screen.getByRole("heading", { level: 1, name: "5e primaire" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(10);
    expect(screen.getByText("0 / 40 leçons")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /commencer mon parcours/i })).toBeInTheDocument();
    expect(screen.queryByText("À venir")).not.toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /Yamba.*5e primaire/i })).toBeInTheDocument();
  });

  it("montre les quatre leçons et l'évaluation de chaque module, et le grand bilan au module 10", () => {
    renderAt("/app/apprentissages/primaire/5/mathematiques/modules/MATH-5P-U03");
    expect(screen.getAllByRole("article")).toHaveLength(5);
    cleanup();

    renderAt("/app/apprentissages/primaire/5/mathematiques/modules/MATH-5P-U10");
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(6);
    expect(within(articles[5]).getByText("Grand bilan final")).toBeInTheDocument();
    for (const article of articles) {
      expect(within(article).getByRole("link", { name: /commencer/i })).toBeInTheDocument();
    }
  });

  it("compte une leçon terminée dans la progression générale", () => {
    const lesson = PRIMARY_FIVE_MODULES[0].lessons[0];
    const completed = lesson.steps.reduce(
      (progress, step) => completeLearningStep(progress, lesson, step.id, true),
      createEmptyCourseProgress(PRIMARY_FIVE_COURSE.id),
    );
    setSessionCourseProgress(completed);

    renderAt("/app/apprentissages/primaire/5/mathematiques");
    expect(screen.getByText("1 / 40 leçons")).toBeInTheDocument();
    expect(within(screen.getAllByRole("article")[0]).getByText("1 / 4 leçons")).toBeInTheDocument();
  });

  it("donne un indice après une erreur, puis accepte une réponse décimale écrite avec une virgule ou un point", async () => {
    renderAt("/app/apprentissages/primaire/5/mathematiques/modules/MATH-5P-U05/lecons/MATH-5P-U05-L03");
    expect(await screen.findByText(/l.une mesure 3,75\sm/)).toBeInTheDocument();
    for (let step = 0; step < 2; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: /j.ai compris, je continue/i }));
    }
    // Je manipule (choix de la pose), puis exemple guidé.
    fireEvent.click(screen.getByRole("button", { name: /virgules alignées/i }));
    fireEvent.click(screen.getByRole("button", { name: "Vérifier ma réponse" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    fireEvent.click(screen.getByRole("button", { name: /j.ai compris, je continue/i }));

    // À toi de jouer : 6,48 + 2,7.
    const input = screen.getByRole("textbox", { name: "Ma réponse" });
    fireEvent.change(input, { target: { value: "8,18" } });
    fireEvent.click(screen.getByRole("button", { name: "Vérifier ma réponse" }));
    expect(screen.getByText(/Écris 2,7 avec deux décimales/)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "9.18" } });
    fireEvent.click(screen.getByRole("button", { name: "Vérifier ma réponse" }));
    expect(screen.getByText("Bravo, cette activité est réussie !")).toBeInTheDocument();
  });

  it("garde la zone interactive et les actions visibles à 320 px", async () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 320 });
    window.dispatchEvent(new Event("resize"));
    renderAt(LESSON_ONE);

    expect(await screen.findByText(/348\s726 arbres/)).toBeVisible();
    expect(screen.getByRole("button", { name: /j.ai compris, je continue/i })).toBeVisible();
    expect(screen.getByRole("link", { name: /retour au module/i })).toBeVisible();
  });

  it("affiche le cours et la première leçon en anglais, sans repli français", async () => {
    await i18next.changeLanguage("en");
    renderAt("/app/apprentissages/primaire/5/mathematiques");
    expect(screen.getByRole("heading", { level: 1, name: "5th grade" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /start my learning path/i })).toBeInTheDocument();
    cleanup();

    renderAt(LESSON_ONE);
    expect(await screen.findByText(/348,726 trees counted/)).toBeInTheDocument();
    expect(screen.queryByText(/348\s726 arbres/)).not.toBeInTheDocument();
  });
});
