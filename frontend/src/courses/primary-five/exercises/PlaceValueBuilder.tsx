import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import kitStyles from "../../components/exercise-kit/exercise-kit.module.css";
import { NumericStepper } from "../../components/exercise-kit/NumericStepper";
import { useRoundedExercise } from "../../components/exercise-kit/use-rounds";
import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseWidgetProps, PlaceValueBuildExercise } from "./exercise-types";
import { NAMESPACE, useFormatNumber } from "./use-format";

type PlaceValueBuilderProps = ExerciseWidgetProps<PlaceValueBuildExercise>;

// Rangs de la 5e primaire : centaine de mille, dizaine de mille, unité de
// mille, centaine, dizaine, unité (nombres jusqu'au million) — un rang de
// plus que la 4e primaire. Comme en 4e, ce widget reste propre au niveau et
// réutilise `ActivityShell` et `NumericStepper` du kit.
const PLACES = [
  { key: "cm", divisor: 100000 },
  { key: "dm", divisor: 10000 },
  { key: "um", divisor: 1000 },
  { key: "c", divisor: 100 },
  { key: "d", divisor: 10 },
  { key: "u", divisor: 1 },
] as const;

type PlaceKey = (typeof PLACES)[number]["key"];

function decompose(value: number): Record<PlaceKey, number> {
  let remainder = value;
  const digits = { cm: 0, dm: 0, um: 0, c: 0, d: 0, u: 0 };
  for (const place of PLACES) {
    digits[place.key] = Math.floor(remainder / place.divisor);
    remainder %= place.divisor;
  }
  return digits;
}

// « Je manipule » : l'enfant compose un ou plusieurs nombres en réglant les
// six compteurs CM/DM/UM/C/D/U jusqu'à la valeur de position attendue.
export function PlaceValueBuilder({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: PlaceValueBuilderProps) {
  const { t } = useTranslation(NAMESPACE);
  const format = useFormatNumber();
  const lastTarget = exercise.targets[exercise.targets.length - 1];
  const [digits, setDigits] = useState(completed ? decompose(lastTarget) : decompose(0));
  const { round, feedback, progressLabel, submit } = useRoundedExercise({
    namespace: NAMESPACE,
    roundCount: exercise.targets.length,
    completed,
    hintKey,
    strongHintKey,
    onValidated,
  });

  const target = exercise.targets[round];
  const expected = decompose(target);

  const validate = () => {
    const correct = PLACES.every((place) => digits[place.key] === expected[place.key]);
    submit(correct, () => setDigits(decompose(0)));
  };

  return (
    <ActivityShell
      namespace={NAMESPACE}
      titleKey={titleKey}
      instructionKey={instructionKey}
      completed={completed}
      feedback={feedback}
      onValidate={validate}
      progressLabel={progressLabel}
    >
      <p className={kitStyles.targetNumber} aria-live="polite">
        {t("exercise.placeValue.target", { number: format(target) })}
      </p>
      <div className={styles.stickControls6}>
        {PLACES.map((place) => (
          <NumericStepper
            key={place.key}
            label={t(`exercise.placeValue.${place.key}`)}
            value={digits[place.key]}
            min={0}
            max={exercise.maxDigit}
            decreaseLabel={t("exercise.placeValue.decrease", { label: t(`exercise.placeValue.${place.key}`) })}
            increaseLabel={t("exercise.placeValue.increase", { label: t(`exercise.placeValue.${place.key}`) })}
            onChange={(value) => setDigits((current) => ({ ...current, [place.key]: value }))}
          />
        ))}
      </div>
      <strong className={kitStyles.placeValueRepresentation}>
        {t("exercise.placeValue.representation", digits)}
      </strong>
    </ActivityShell>
  );
}
