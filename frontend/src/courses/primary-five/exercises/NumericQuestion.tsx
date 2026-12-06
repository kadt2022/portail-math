import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import { ChoiceGroup } from "../../components/exercise-kit/ChoiceGroup";
import kitStyles from "../../components/exercise-kit/exercise-kit.module.css";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import { parseDecimal, sameDecimal } from "../number-words";
import styles from "../PrimaryFiveLesson.module.css";
import { ExerciseVisual } from "./ExerciseVisual";
import type { ExerciseWidgetProps, NumericQuestionExercise } from "./exercise-types";
import { NAMESPACE, useFormatNumber } from "./use-format";

type NumericQuestionProps = ExerciseWidgetProps<NumericQuestionExercise>;

// Question numérique de la 5e primaire : la réponse peut être un nombre à
// virgule. Le champ est un texte (clavier décimal sur téléphone) plutôt
// qu'un <input type="number">, qui refuse la virgule dans certains
// navigateurs et ignore les espaces entre les milliers.
export function NumericQuestion({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: NumericQuestionProps) {
  const { t } = useTranslation(NAMESPACE);
  const format = useFormatNumber();
  const [value, setValue] = useState(completed ? format(exercise.answer) : "");
  const [selected, setSelected] = useState<number | null>(completed ? exercise.answer : null);
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);

  const validate = () => {
    const given = exercise.choices ? selected : parseDecimal(value);
    if (given !== null && !Number.isNaN(given) && sameDecimal(given, exercise.answer)) {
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
      {exercise.visual ? <ExerciseVisual visual={exercise.visual} /> : null}
      {exercise.choices ? (
        <ChoiceGroup
          choices={exercise.choices}
          selected={selected}
          ariaLabel={t(instructionKey)}
          onSelect={(choice) => {
            setSelected(choice);
            reset();
          }}
          labelFor={(choice) => format(choice, exercise.minimumDecimals)}
        />
      ) : (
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
          {exercise.unitKey ? <span className={styles.answerUnit}>{t(exercise.unitKey)}</span> : null}
        </div>
      )}
    </ActivityShell>
  );
}
