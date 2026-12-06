import { useTranslation } from "react-i18next";

import { formatNumber } from "../number-words";

export const NAMESPACE = "primaryFive";

// Formatage des nombres dans la langue courante (« 245 368 » / « 2,45 » en
// français ; « 245,368 » / « 2.45 » en anglais).
export function useFormatNumber() {
  const { i18n } = useTranslation(NAMESPACE);
  return (value: number, minimumDecimals = 0) => formatNumber(value, i18n.language, minimumDecimals);
}
