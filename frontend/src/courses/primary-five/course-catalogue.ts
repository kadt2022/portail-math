import type { CourseDefinition, CourseItem, CourseModule } from "../course-engine/course-model";
import { courseLessonPath, courseModulePath } from "../course-engine/course-model";
import { evaluation, findItem, findModule, lesson, step } from "../course-engine/course-scaffold";

export const PRIMARY_FIVE_COURSE_ID = "MATH-5P";
export const PRIMARY_FIVE_BASE_PATH = "/apprentissages/primaire/5/mathematiques";
const MODULE_ID_PREFIX = "MATH-5P-U";

// Grand bilan final du livre (10 questions), rattaché au module 10 comme en
// 2e primaire : il apparaît après l'évaluation de l'unité 10.
export const PRIMARY_FIVE_FINAL_ASSESSMENT_ID = "MATH-5P-BILAN";
export const PRIMARY_FIVE_FINAL_QUESTION_COUNT = 10;

function finalAssessment(moduleId: string): CourseItem {
  const kinds = [...Array.from({ length: PRIMARY_FIVE_FINAL_QUESTION_COUNT }, () => "practice" as const), "assess" as const];
  return {
    id: PRIMARY_FIVE_FINAL_ASSESSMENT_ID,
    moduleId,
    kind: "evaluation",
    titleKey: "evaluation.finalTitle",
    publication: "available",
    steps: kinds.map((kind, index) => step(PRIMARY_FIVE_FINAL_ASSESSMENT_ID, kind, index)),
  };
}

// Les dix unités du livre « Je découvre les maths autour de moi — 5e
// primaire » : quatre leçons et une évaluation chacune, toutes publiées. Les
// titres viennent de `lessons.uXXlYY.title` et `evaluation.uXX.title` (i18n).
function unitModule(number: number, illustration: string): CourseModule {
  const unit = String(number).padStart(2, "0");
  const moduleId = `${MODULE_ID_PREFIX}${unit}`;
  const evaluationItem = evaluation(moduleId);
  return {
    id: moduleId,
    number,
    titleKey: `modules.m${number}.title`,
    illustration,
    publication: "available",
    plannedLessonCount: 4,
    lessons: [1, 2, 3, 4].map((lessonNumber) =>
      lesson(moduleId, lessonNumber, `lessons.u${unit}l${String(lessonNumber).padStart(2, "0")}.title`),
    ),
    evaluation: { ...evaluationItem, titleKey: `evaluation.u${unit}.title` },
    ...(number === 10 ? { finalEvaluation: finalAssessment(moduleId) } : {}),
  };
}

export const PRIMARY_FIVE_MODULES: readonly CourseModule[] = [
  unitModule(1, "0 · 1 000 000"),
  unitModule(2, "+ −"),
  unitModule(3, "× ÷"),
  unitModule(4, "¾"),
  unitModule(5, "0,01"),
  unitModule(6, "FC · 1:5"),
  unitModule(7, "km · kg · L · h"),
  unitModule(8, "△ ▭ ○"),
  unitModule(9, "▣ (x, y)"),
  unitModule(10, "▤ x̄"),
];

export const PRIMARY_FIVE_COURSE: CourseDefinition = {
  id: PRIMARY_FIVE_COURSE_ID,
  basePath: PRIMARY_FIVE_BASE_PATH,
  plannedLessonCount: 40,
  modules: PRIMARY_FIVE_MODULES,
};

export function getPrimaryFiveModule(moduleId: string | undefined) {
  return findModule(PRIMARY_FIVE_MODULES, moduleId);
}

export function getPrimaryFiveItem(module: CourseModule, itemId: string | undefined) {
  return findItem(module, itemId);
}

export function modulePath(moduleId: string) {
  return courseModulePath(PRIMARY_FIVE_COURSE, moduleId);
}

export function lessonPath(moduleId: string, lessonId: string) {
  return courseLessonPath(PRIMARY_FIVE_COURSE, moduleId, lessonId);
}
