import type { Exercise } from "../exercises/exercise-types";

export interface ExerciseStepContent {
  titleKey: string;
  instructionKey: string;
  hintKey: string;
  strongHintKey: string;
  exercise: Exercise;
}

// Contenu d'une leçon, étape par étape (voir LESSON_STEP_KINDS du moteur) :
// situation de départ, découverte, manipulation, exemple guidé (étapes de
// résolution du livre + les trois exercices Facile / Intermédiaire /
// Réflexion), entraînement, réflexion, mini-jeu, règle à retenir, vérification.
export interface LessonContent {
  objectiveKey: string;
  situationKey: string;
  discoverKey: string;
  manipulate: ExerciseStepContent;
  exampleMethodKey: string;
  examplePromptKeys: readonly string[];
  practice: ExerciseStepContent;
  reflect: ExerciseStepContent;
  play: ExerciseStepContent;
  rememberKey: string;
  check: ExerciseStepContent;
}

export interface EvaluationContent {
  introKey: string;
  items: readonly ExerciseStepContent[];
}

// Une étape d'exercice : `prefix` porte l'indice et l'indice renforcé
// (`<prefix>.hint`, `<prefix>.strongHint`). Le titre par défaut est celui de
// l'étape (Je manipule, À toi de jouer...).
export function step(
  prefix: string,
  instructionKey: string,
  exercise: Exercise,
  titleKey = `content.common.title.${prefix.split(".").at(-1)}`,
): ExerciseStepContent {
  return {
    titleKey,
    instructionKey,
    hintKey: `${prefix}.hint`,
    strongHintKey: `${prefix}.strongHint`,
    exercise,
  };
}
