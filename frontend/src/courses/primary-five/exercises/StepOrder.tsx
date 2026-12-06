import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseWidgetProps, StepOrderExercise } from "./exercise-types";
import { NAMESPACE } from "./use-format";

type StepOrderProps = ExerciseWidgetProps<StepOrderExercise>;

// Les étapes sont proposées dans l'ordre inverse : jamais déjà rangées.
function proposedOrder(stepKeys: readonly string[]) {
  return [...stepKeys].reverse();
}

// Remettre des étapes dans l'ordre : l'enfant touche les étapes une à une.
export function StepOrder({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: StepOrderProps) {
  const { t } = useTranslation(NAMESPACE);
  const [placed, setPlaced] = useState<readonly string[]>(completed ? exercise.stepKeys : []);
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);
  const remaining = proposedOrder(exercise.stepKeys).filter((key) => !placed.includes(key));

  const validate = () => {
    const correct = placed.length === exercise.stepKeys.length && placed.every((key, index) => key === exercise.stepKeys[index]);
    if (correct) {
      onValidated();
      return;
    }
    registerWrong();
  };

  return (
    <ActivityShell
      namespace={NAMESPACE}
      titleKey={titleKey}
      instructionKey={instructionKey}
      completed={completed}
      feedback={feedback}
      onValidate={validate}
    >
      <div className={styles.stepList} aria-label={t("exercise.steps.available")}>
        {remaining.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setPlaced((current) => [...current, key]);
              reset();
            }}
          >
            {t(key)}
          </button>
        ))}
      </div>
      <ol className={styles.stepPlaced} aria-label={t("exercise.steps.placed")}>
        {placed.map((key, index) => (
          <li key={key}>
            <button
              type="button"
              aria-label={t("exercise.steps.remove", { position: index + 1 })}
              onClick={() => {
                setPlaced((current) => current.filter((candidate) => candidate !== key));
                reset();
              }}
            >
              {index + 1}. {t(key)}
            </button>
          </li>
        ))}
      </ol>
    </ActivityShell>
  );
}
