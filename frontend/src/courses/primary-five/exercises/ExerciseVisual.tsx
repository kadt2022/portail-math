import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";

import styles from "../PrimaryFiveLesson.module.css";
import type { ExerciseVisual as ExerciseVisualData, ShapeName } from "./exercise-types";
import { NAMESPACE, useFormatNumber } from "./use-format";

// Figures dessinées dans un carré de 100 × 100 : aucune ne contient de
// texte, leur nom accessible vient d'une clé i18n (exercise.visual.shape.*).
const SHAPES: Record<ShapeName, ReactElement> = {
  square: <rect x="22" y="22" width="56" height="56" />,
  rectangle: <rect x="10" y="30" width="80" height="40" />,
  "isosceles-triangle": <polygon points="50,12 84,86 16,86" />,
  "right-triangle": <polygon points="20,16 20,84 84,84" />,
  trapezoid: <polygon points="32,26 68,26 90,78 10,78" />,
  rhombus: <polygon points="50,10 84,50 50,90 16,50" />,
  circle: (
    <g>
      <circle cx="50" cy="50" r="38" />
      <line x1="50" y1="50" x2="88" y2="50" />
      <circle cx="50" cy="50" r="2.5" />
    </g>
  ),
  cube: (
    <g>
      <rect x="18" y="38" width="44" height="44" />
      <polygon points="18,38 38,18 82,18 62,38" />
      <polygon points="62,38 82,18 82,62 62,82" />
    </g>
  ),
  cuboid: (
    <g>
      <rect x="8" y="44" width="62" height="38" />
      <polygon points="8,44 28,24 90,24 70,44" />
      <polygon points="70,44 90,24 90,62 70,82" />
    </g>
  ),
  cylinder: (
    <g>
      <ellipse cx="50" cy="24" rx="28" ry="10" />
      <path d="M22 24 V74 A28 10 0 0 0 78 74 V24" />
    </g>
  ),
  cone: (
    <g>
      <path d="M50 10 L22 76 A28 10 0 0 0 78 76 Z" />
      <ellipse cx="50" cy="76" rx="28" ry="10" fill="none" />
    </g>
  ),
  "cube-net": (
    <g>
      <rect x="30" y="20" width="20" height="20" />
      <rect x="10" y="40" width="20" height="20" />
      <rect x="30" y="40" width="20" height="20" />
      <rect x="50" y="40" width="20" height="20" />
      <rect x="70" y="40" width="20" height="20" />
      <rect x="30" y="60" width="20" height="20" />
    </g>
  ),
  "broken-net": (
    <g>
      {[5, 20, 35, 50, 65, 80].map((x) => (
        <rect key={x} x={x} y="42" width="15" height="15" />
      ))}
    </g>
  ),
};

export function ExerciseVisual({ visual }: { visual: ExerciseVisualData }) {
  const { t } = useTranslation(NAMESPACE);
  const format = useFormatNumber();

  switch (visual.kind) {
    case "fraction-bars":
      return (
        <div className={styles.fractionBars} role="img" aria-label={t("exercise.visual.fractionBars")}>
          {visual.bars.map((bar, barIndex) => (
            <div
              key={barIndex}
              className={styles.fractionBar}
              aria-label={t("exercise.visual.fractionBar", { shaded: bar.shaded, parts: bar.parts })}
            >
              {Array.from({ length: bar.parts }, (_, index) => (
                <span key={index} className={index < bar.shaded ? styles.fractionCellOn : styles.fractionCell} />
              ))}
            </div>
          ))}
        </div>
      );
    case "shape":
      return (
        <svg className={styles.shapeFigure} viewBox="0 0 100 100" role="img" aria-label={t(`exercise.visual.shape.${visual.shape}`)}>
          {SHAPES[visual.shape]}
        </svg>
      );
    case "table":
      return (
        <table className={styles.dataTable}>
          <thead>
            <tr>
              {visual.headerKeys.map((key) => (
                <th key={key} scope="col">{t(key)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{typeof cell === "number" ? format(cell) : t(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "bar-chart": {
      const tallest = Math.max(...visual.values.map((value) => value / visual.unitValue));
      return (
        <figure className={styles.barChart} aria-label={t("exercise.visual.barChart", { value: format(visual.unitValue) })}>
          <div className={styles.barChartBars}>
            {visual.values.map((value, index) => {
              const cells = value / visual.unitValue;
              return (
                <div key={visual.labelKeys[index]} className={styles.barChartColumn}>
                  <div
                    className={styles.barChartBar}
                    style={{ gridTemplateRows: `repeat(${tallest}, 1fr)` }}
                    role="img"
                    aria-label={t("exercise.visual.barCells", { label: t(visual.labelKeys[index]), count: cells })}
                  >
                    {Array.from({ length: tallest }, (_, cell) => (
                      <span key={cell} className={tallest - cell <= cells ? styles.barChartCellOn : styles.barChartCell} />
                    ))}
                  </div>
                  <span className={styles.barChartLabel}>{t(visual.labelKeys[index])}</span>
                </div>
              );
            })}
          </div>
          <figcaption>{t("exercise.visual.barLegend", { value: format(visual.unitValue) })}</figcaption>
        </figure>
      );
    }
    case "number-line": {
      const count = Math.round((visual.to - visual.from) / visual.step);
      const ticks = Array.from({ length: count + 1 }, (_, index) => Number((visual.from + index * visual.step).toFixed(6)));
      return (
        <div className={styles.numberLine} role="img" aria-label={t("exercise.visual.numberLine", { from: format(visual.from), to: format(visual.to) })}>
          <div className={styles.numberLineTrack}>
            {visual.marks.map((mark, index) => (
              <span
                key={mark}
                className={styles.numberLineMark}
                style={{ left: `${((mark - visual.from) / (visual.to - visual.from)) * 100}%` }}
              >
                {String.fromCharCode(65 + index)}
              </span>
            ))}
          </div>
          <div className={styles.numberLineTicks} aria-hidden="true">
            {ticks.map((tick, index) => (
              <span key={tick} style={{ left: `${(index / count) * 100}%` }}>
                {index === 0 || index === count ? format(tick) : ""}
              </span>
            ))}
          </div>
        </div>
      );
    }
    default:
      return null;
  }
}
