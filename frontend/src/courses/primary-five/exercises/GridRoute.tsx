import { useState } from "react";
import { useTranslation } from "react-i18next";

import { ActivityShell } from "../../components/exercise-kit/ActivityShell";
import kitStyles from "../../components/exercise-kit/exercise-kit.module.css";
import { hintForAttempts, useAttempts } from "../../components/exercise-kit/use-attempts";
import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseWidgetProps, GridRouteExercise } from "./exercise-types";
import { NAMESPACE } from "./use-format";

type GridRouteProps = ExerciseWidgetProps<GridRouteExercise>;

type Direction = "up" | "down" | "left" | "right";

const MOVES: Record<Direction, readonly [number, number]> = {
  up: [0, 1],
  down: [0, -1],
  left: [-1, 0],
  right: [1, 0],
};

// Plan quadrillé : (0, 0) est en bas à gauche, la première coordonnée est
// la colonne (convention annoncée dans la leçon). L'enfant déplace le pion
// case par case ; un obstacle ne peut pas être traversé.
export function GridRoute({ exercise, titleKey, instructionKey, hintKey, strongHintKey, completed, onValidated }: GridRouteProps) {
  const { t } = useTranslation(NAMESPACE);
  const [position, setPosition] = useState<readonly [number, number]>(completed ? exercise.target : exercise.start);
  const [moves, setMoves] = useState(0);
  const { attempts, registerWrong, reset } = useAttempts();
  const feedback = hintForAttempts(attempts, t, hintKey, strongHintKey);
  const isObstacle = (column: number, row: number) =>
    (exercise.obstacles ?? []).some(([obstacleColumn, obstacleRow]) => obstacleColumn === column && obstacleRow === row);

  const move = (direction: Direction) => {
    const [dx, dy] = MOVES[direction];
    const column = position[0] + dx;
    const row = position[1] + dy;
    if (column < 0 || column >= exercise.columns || row < 0 || row >= exercise.rows || isObstacle(column, row)) {
      return;
    }
    setPosition([column, row]);
    setMoves((current) => current + 1);
    reset();
  };

  const validate = () => {
    if (position[0] === exercise.target[0] && position[1] === exercise.target[1]) {
      onValidated();
      return;
    }
    registerWrong();
  };

  const directions: readonly Direction[] = ["up", "left", "right", "down"];
  const rows = Array.from({ length: exercise.rows }, (_, reversed) => exercise.rows - 1 - reversed);
  const columns = Array.from({ length: exercise.columns }, (_, column) => column);

  return (
    <ActivityShell
      namespace={NAMESPACE}
      titleKey={titleKey}
      instructionKey={instructionKey}
      completed={completed}
      feedback={feedback}
      onValidate={validate}
    >
      <p className={kitStyles.targetNumber}>
        {t("exercise.grid.target", { column: exercise.target[0], row: exercise.target[1] })}
      </p>
      <div
        className={styles.routeGrid}
        style={{ gridTemplateColumns: `1.4em repeat(${exercise.columns}, minmax(0, 1fr))` }}
        role="img"
        aria-label={t("exercise.grid.position", { column: position[0], row: position[1] })}
      >
        {rows.flatMap((row) => [
          <b key={`label-${row}`} className={styles.routeAxis}>{row}</b>,
          ...columns.map((column) => {
            const isPawn = position[0] === column && position[1] === row;
            const isTarget = exercise.target[0] === column && exercise.target[1] === row;
            const blocked = isObstacle(column, row);
            return (
              <span
                key={`${column}-${row}`}
                className={
                  isPawn ? styles.routePawn : blocked ? styles.routeObstacle : isTarget ? styles.routeTarget : undefined
                }
              />
            );
          }),
        ])}
        <b className={styles.routeAxis} aria-hidden="true" />
        {columns.map((column) => (
          <b key={`axis-${column}`} className={styles.routeAxis}>{column}</b>
        ))}
      </div>
      <div className={styles.routeControls}>
        {directions.map((direction) => (
          <button key={direction} type="button" onClick={() => move(direction)}>
            {t(`exercise.grid.${direction}`)}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setPosition(exercise.start);
            setMoves(0);
            reset();
          }}
        >
          {t("exercise.grid.restart")}
        </button>
      </div>
      <strong className={kitStyles.placeValueRepresentation} aria-live="polite">
        {t("exercise.grid.status", { column: position[0], row: position[1], count: moves })}
      </strong>
    </ActivityShell>
  );
}
