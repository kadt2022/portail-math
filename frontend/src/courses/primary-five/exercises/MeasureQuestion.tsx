import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import kitStyles from "../../components/exercise-kit/exercise-kit.module.css";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import { parseDecimal } from "../number-words";
import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseWidgetProps, MeasureQuestionExercise } from "./exercise-types";
import { NAMESPACE } from "./use-format";

type MeasureQuestionProps = ExerciseWidgetProps<MeasureQuestionExercise>;

// Mesure en plusieurs unités (« 7 km 250 m », « 2 h 35 min ») : une case
// par unité, toutes doivent être justes.
export function MeasureQuestion({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: MeasureQuestionProps) {
  const { t } = useTranslation(NAMESPACE);
  const [values, setValues] = useState<readonly string[]>(
    exercise.fields.map((field) => (completed ? String(field.answer) : "")),
  );
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);

  const validate = () => {
    // Une case laissée vide vaut 0 : « 11 h » est une réponse juste pour 11 h 0 min.
    const correct = exercise.fields.every((field, index) => {
      const typed = values[index].trim();
      return (typed === "" ? 0 : parseDecimal(typed)) === field.answer;
    });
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
      <p className={kitStyles.questionPrompt}>{t(exercise.promptKey, exercise.promptValues)}</p>
      <div className={styles.answerRow}>
        {exercise.fields.map((field, index) => (
          <label key={field.unitKey} className={styles.measureField}>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              className={styles.answerInput}
              value={values[index]}
              aria-label={t("exercise.measure.fieldLabel", { unit: t(field.unitKey) })}
              onChange={(event) => {
                const next = event.target.value;
                setValues((current) => current.map((value, position) => (position === index ? next : value)));
                reset();
              }}
            />
            <span className={styles.answerUnit} aria-hidden="true">{t(field.unitKey)}</span>
          </label>
        ))}
      </div>
    </ActivityShell>
  );
}
