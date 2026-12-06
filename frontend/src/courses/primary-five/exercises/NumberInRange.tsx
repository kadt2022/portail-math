import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import kitStyles from "../../components/exercise-kit/exercise-kit.module.css";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import { parseDecimal } from "../number-words";
import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseWidgetProps, NumberInRangeExercise } from "./exercise-types";
import { NAMESPACE, useFormatNumber } from "./use-format";

type NumberInRangeProps = ExerciseWidgetProps<NumberInRangeExercise>;

// Plusieurs réponses sont justes : tout nombre strictement compris entre les
// deux bornes (par exemple 4,25 entre 4,2 et 4,3).
export function NumberInRange({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: NumberInRangeProps) {
  const { t } = useTranslation(NAMESPACE);
  const format = useFormatNumber();
  const [value, setValue] = useState(completed ? format((exercise.min + exercise.max) / 2) : "");
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);

  const validate = () => {
    const given = parseDecimal(value);
    if (!Number.isNaN(given) && given > exercise.min && given < exercise.max) {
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
      <p className={kitStyles.questionPrompt}>
        {t("exercise.numberInRange.prompt", { min: format(exercise.min), max: format(exercise.max) })}
      </p>
      <div className={styles.answerRow}>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className={styles.answerInput}
          value={value}
          aria-label={t("exercise.numeric.answerLabel")}
          onChange={(event) => {
            setValue(event.target.value);
            reset();
          }}
        />
      </div>
    </ActivityShell>
  );
}
