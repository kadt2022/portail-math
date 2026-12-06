import { GenericLessonPage } from "../components/GenericLessonPage";
import { ExplanationBlock } from "../components/exercise-kit/ExplanationBlock";
import { GuidedExample } from "../components/exercise-kit/GuidedExample";
import { LessonSummary } from "../components/exercise-kit/LessonSummary";
import { SelfAssessment } from "../components/exercise-kit/SelfAssessment";
import { SituationBlock } from "../components/exercise-kit/SituationBlock";
import {
  getPrimaryFiveItem,
  getPrimaryFiveModule,
  lessonPath,
  modulePath,
  PRIMARY_FIVE_BASE_PATH,
  PRIMARY_FIVE_COURSE,
  PRIMARY_FIVE_MODULES,
} from "./course-catalogue";
import { PRIMARY_FIVE_EVALUATION_CONTENT, PRIMARY_FIVE_LESSON_CONTENT } from "./content";
import type { EvaluationContent, LessonContent } from "./content/lesson-content";
import { InteractiveExercise } from "./exercises/InteractiveExercise";
import styles from "./PrimaryFiveLesson.module.css";

const NAMESPACE = "primaryFive";

// Page de leçon de la 5e primaire : la mécanique commune (progression,
// reprise, écran de fin, navigation) vient de GenericLessonPage ; ce
// fichier ne choisit que le bloc ou l'exercice de chaque étape. Le contenu
// est livré avec le portail (voir ./content), comme en 1re, 2e et 3e.
export function PrimaryFiveLessonPage() {
  return (
    <GenericLessonPage<LessonContent, EvaluationContent>
      namespace={NAMESPACE}
      course={PRIMARY_FIVE_COURSE}
      modules={PRIMARY_FIVE_MODULES}
      basePath={PRIMARY_FIVE_BASE_PATH}
      getModuleById={getPrimaryFiveModule}
      getItemById={getPrimaryFiveItem}
      modulePath={modulePath}
      lessonPath={lessonPath}
      lessonContentById={PRIMARY_FIVE_LESSON_CONTENT}
      evaluationContentById={PRIMARY_FIVE_EVALUATION_CONTENT}
      getObjectiveKey={(lessonContent, evaluationContent) => lessonContent?.objectiveKey ?? evaluationContent?.introKey}
      pageStyles={{
        duration: styles.duration,
        lessonContext: styles.lessonContext,
        lessonActions: styles.lessonActions,
      }}
      renderStep={({ step, stepIndex, stepCompleted, lessonContent, evaluationContent, onValidated, onInfoConfirmed }) => {
        if (evaluationContent) {
          if (step.kind === "assess") {
            return <SelfAssessment namespace={NAMESPACE} completed={stepCompleted} onValidated={onInfoConfirmed} />;
          }
          const question = evaluationContent.items[stepIndex];
          return <InteractiveExercise key={step.id} {...question} completed={stepCompleted} onValidated={onValidated} />;
        }

        if (!lessonContent) {
          return null;
        }

        switch (step.kind) {
          case "situation":
            return (
              <SituationBlock namespace={NAMESPACE} textKey={lessonContent.situationKey} completed={stepCompleted} onValidated={onInfoConfirmed} />
            );
          case "discover":
            return (
              <ExplanationBlock namespace={NAMESPACE} textKey={lessonContent.discoverKey} completed={stepCompleted} onValidated={onInfoConfirmed} />
            );
          case "manipulate":
            return <InteractiveExercise key={step.id} {...lessonContent.manipulate} completed={stepCompleted} onValidated={onValidated} />;
          case "example":
            return (
              <GuidedExample
                namespace={NAMESPACE}
                methodKey={lessonContent.exampleMethodKey}
                promptKeys={lessonContent.examplePromptKeys}
                completed={stepCompleted}
                onValidated={onInfoConfirmed}
              />
            );
          case "practice":
            return <InteractiveExercise key={step.id} {...lessonContent.practice} completed={stepCompleted} onValidated={onValidated} />;
          case "reflect":
            return <InteractiveExercise key={step.id} {...lessonContent.reflect} completed={stepCompleted} onValidated={onValidated} />;
          case "play":
            return <InteractiveExercise key={step.id} {...lessonContent.play} completed={stepCompleted} onValidated={onValidated} />;
          case "remember":
            return (
              <LessonSummary namespace={NAMESPACE} textKey={lessonContent.rememberKey} completed={stepCompleted} onValidated={onInfoConfirmed} />
            );
          case "check":
            return <InteractiveExercise key={step.id} {...lessonContent.check} completed={stepCompleted} onValidated={onValidated} />;
          default:
            return null;
        }
      }}
    />
  );
}
