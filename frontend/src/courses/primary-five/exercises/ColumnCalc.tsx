import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import styles from "../PrimaryFiveLesson.module.css";
import { columnCalcResult, type ColumnCalcExercise, type ExerciseWidgetProps } from "./exercise-types";
import { NAMESPACE, useFormatNumber } from "./use-format";

type ColumnCalcProps = ExerciseWidgetProps<ColumnCalcExercise>;

const RANK_NAMES = ["units", "tens", "hundreds", "thousands", "tenThousands", "hundredThousands", "millions"] as const;
const OPERATOR_LABEL = { "+": "+", "-": "−", x: "×" } as const;

// Opération posée : les nombres sont alignés par rang, l'enfant écrit le
// résultat chiffre par chiffre. Les produits partiels d'une multiplication
// se font sur le cahier ; seul le résultat final est demandé ici.
export function ColumnCalc({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: ColumnCalcProps) {
  const { t } = useTranslation(NAMESPACE);
  const format = useFormatNumber();
  const expected = columnCalcResult(exercise);
  const width = Math.max(...exercise.operands.map((value) => String(value).length), String(expected).length);
  const [digits, setDigits] = useState<readonly string[]>(
    completed
      ? String(expected).padStart(width, " ").split("").map((digit) => digit.trim())
      : Array.from({ length: width }, () => ""),
  );
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);

  const validate = () => {
    const given = digits.join("");
    if (given !== "" && Number(given) === expected) {
      onValidated();
      return;
    }
    registerWrong();
  };

  const padded = (value: number) => String(value).padStart(width, " ").split("");
  const operator = OPERATOR_LABEL[exercise.operation];
  const label = exercise.operands.map((value) => format(value)).join(` ${operator} `);

  return (
    <ActivityShell
      namespace={NAMESPACE}
      titleKey={titleKey}
      instructionKey={instructionKey}
      completed={completed}
      feedback={feedback}
      onValidate={validate}
    >
      <div className={styles.columnCalc} role="group" aria-label={t("exercise.column.label", { operation: label })}>
        {exercise.operands.map((operand, row) => (
          <div key={row} className={styles.columnRow} aria-hidden="true">
            {row === exercise.operands.length - 1 ? <b>{operator}</b> : null}
            {padded(operand).map((digit, index) => (
              <span key={index}>{digit}</span>
            ))}
          </div>
        ))}
        <div className={styles.columnResult}>
          {digits.map((digit, index) => {
            const rank = width - 1 - index;
            return (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                aria-label={t(`exercise.column.${RANK_NAMES[rank] ?? "units"}`)}
                onChange={(event) => {
                  const cleaned = event.target.value.replace(/\D/g, "").slice(-1);
                  setDigits((current) => current.map((value, position) => (position === index ? cleaned : value)));
                  reset();
                }}
              />
            );
          })}
        </div>
      </div>
    </ActivityShell>
  );
}
