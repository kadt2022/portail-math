import { useTranslation } from "react-i18next";

import { NumberComparator } from "../../components/exercise-kit/NumberComparator";
import { NumberOrderer } from "../../components/exercise-kit/NumberOrderer";
import { NumberWordsMatcher } from "../../components/exercise-kit/NumberWordsMatcher";
import { SequenceFiller } from "../../components/exercise-kit/SequenceFiller";
import { formatNumber, numberToWordsEn, numberToWordsFr } from "../number-words";
import { ColumnCalc } from "./ColumnCalc";
import type { Exercise, ExerciseWidgetProps } from "./exercise-types";
import { FractionShade } from "./FractionShade";
import { GridRoute } from "./GridRoute";
import { MeasureQuestion } from "./MeasureQuestion";
import { NumberInRange } from "./NumberInRange";
import { NumericQuestion } from "./NumericQuestion";
import { PlaceValueBuilder } from "./PlaceValueBuilder";
import { StepOrder } from "./StepOrder";
import { TextChoice } from "./TextChoice";
import { NAMESPACE } from "./use-format";

export type InteractiveExerciseProps = ExerciseWidgetProps<Exercise>;

// Répartiteur : une leçon ne fait jamais référence à un widget concret,
// seulement à un Exercise (voir exercise-types.ts). Les formes communes
// viennent du kit d'exercices partagé, auquel on fournit le formatage des
// nombres (virgule décimale) et l'écriture en lettres jusqu'au million ; les
// formes propres à la 5e primaire sont rendues par les widgets locaux.
export function InteractiveExercise(props: InteractiveExerciseProps) {
  const { exercise } = props;
  const { i18n } = useTranslation(NAMESPACE);
  const format = (value: number) => formatNumber(value, i18n.language);
  const wordsOf = (i18n.resolvedLanguage ?? i18n.language).startsWith("en") ? numberToWordsEn : numberToWordsFr;
  const shared = { namespace: NAMESPACE, formatNumber: format };

  switch (exercise.kind) {
    case "place-value-build":
      return <PlaceValueBuilder {...props} exercise={exercise} />;
    case "number-words-match":
      return <NumberWordsMatcher {...props} {...shared} exercise={exercise} wordsOf={wordsOf} />;
    case "compare-numbers":
      return <NumberComparator {...props} {...shared} exercise={exercise} />;
    case "sequence-fill":
      return <SequenceFiller {...props} {...shared} exercise={exercise} />;
    case "number-order":
      return <NumberOrderer {...props} {...shared} exercise={exercise} />;
    case "numeric-question":
      return <NumericQuestion {...props} exercise={exercise} />;
    case "number-in-range":
      return <NumberInRange {...props} exercise={exercise} />;
    case "text-choice":
      return <TextChoice {...props} exercise={exercise} />;
    case "measure-question":
      return <MeasureQuestion {...props} exercise={exercise} />;
    case "fraction-shade":
      return <FractionShade {...props} exercise={exercise} />;
    case "column-calc":
      return <ColumnCalc {...props} exercise={exercise} />;
    case "grid-route":
      return <GridRoute {...props} exercise={exercise} />;
    case "step-order":
      return <StepOrder {...props} exercise={exercise} />;
    default:
      return null;
  }
}
