// Nombres de la 5e primaire : écriture en toutes lettres jusqu'au million,
// formatage et lecture des nombres à virgule.
//
// La grammaire 0-999 vient de ../course-engine/number-words-base.ts (comme
// en 4e primaire) : on ne compose ici que le groupe des milliers et le
// million, sans redéfinir les règles de base.

import { EN_UNITS, FR_UNITS, enBelowThousand, enTensAndUnits, frBelowThousand } from "../course-engine/number-words-base";

const MAX_WORDS = 1_000_000;

function checkRange(value: number, language: "fr" | "en") {
  const n = Math.round(value);
  if (n < 0 || n > MAX_WORDS) {
    throw new RangeError(
      language === "fr"
        ? `numberToWordsFr ne gère que 0 à 1 000 000 (reçu ${n})`
        : `numberToWordsEn only supports 0 to 1 000 000 (received ${n})`,
    );
  }
  return n;
}

export function numberToWordsFr(value: number): string {
  const n = checkRange(value, "fr");
  if (n === 0) return FR_UNITS[0];
  if (n === MAX_WORDS) return "un million";

  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const parts: string[] = [];

  if (thousands > 0) {
    // « cent » et « vingt » multipliés ne prennent pas de s devant « mille »
    // (mille est un adjectif numéral) : « deux cent mille »,
    // « quatre-vingt mille », « trois cent quatre-vingt mille ». On retire donc
    // le s final que la grammaire 0-999 ajoute quand le groupe se termine
    // par l'un de ces deux mots.
    const thousandsWord = frBelowThousand(thousands).replace(/(cent|vingt)s$/, "$1");
    parts.push(thousands === 1 ? "mille" : `${thousandsWord} mille`);
  }
  if (rest > 0) {
    parts.push(frBelowThousand(rest));
  }
  return parts.join(" ");
}

export function numberToWordsEn(value: number): string {
  const n = checkRange(value, "en");
  if (n === 0) return EN_UNITS[0];
  if (n === MAX_WORDS) return "one million";

  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const parts: string[] = [];

  if (thousands > 0) {
    parts.push(`${enBelowThousand(thousands)} thousand`);
  }
  if (rest > 0) {
    parts.push(thousands > 0 && rest < 100 ? `and ${enTensAndUnits(rest)}` : enBelowThousand(rest));
  }
  return parts.join(" ");
}

// Nombre de chiffres après la virgule d'un nombre décimal (0 pour un entier).
// On passe par l'écriture la plus courte de JavaScript (« 6252.5 ») : les
// nombres du cours ont au plus six décimales, sans écriture scientifique.
export function decimalPlaces(value: number): number {
  const text = String(Math.abs(value));
  const dot = text.indexOf(".");
  return dot === -1 ? 0 : text.length - dot - 1;
}

// Regroupe les milliers par une espace fine insécable (« 245 368 », qui ne se
// coupe jamais en fin de ligne) et utilise la virgule décimale (« 2,45 ») en
// français ; virgule des milliers et point décimal en anglais. Volontairement
// indépendant d'Intl.NumberFormat (comme en 4e primaire) : son séparateur
// dépend des données ICU de l'environnement.
// `minimumDecimals` force par exemple deux décimales pour un montant en FC
// (« 6 252,50 »).
export function formatNumber(value: number, language: string, minimumDecimals = 0): string {
  const english = language.startsWith("en");
  const groupSeparator = english ? "," : "\u202f";
  const decimalSeparator = english ? "." : ",";
  const negative = value < 0;
  const decimals = Math.max(decimalPlaces(value), minimumDecimals);
  const [integerPart, decimalPart = ""] = Math.abs(value).toFixed(decimals).split(".");
  const groups: string[] = [];
  for (let end = integerPart.length; end > 0; end -= 3) {
    groups.unshift(integerPart.slice(Math.max(0, end - 3), end));
  }
  const grouped = groups.join(groupSeparator);
  return (negative ? "-" : "") + (decimalPart ? `${grouped}${decimalSeparator}${decimalPart}` : grouped);
}

// Lit une réponse tapée par l'enfant : espaces (y compris insécables) entre
// les milliers tolérées, virgule ou point comme séparateur décimal. Renvoie
// NaN pour toute autre écriture (lettres, deux virgules, champ vide...).
export function parseDecimal(input: string): number {
  const compact = input.replace(/[\s\u00a0\u202f]/g, "").replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(compact)) {
    return Number.NaN;
  }
  return Number(compact);
}

// Égalité de deux nombres décimaux du cours, sans piège d'arrondi binaire
// (0,1 + 0,2 doit valoir 0,3) : les valeurs du cours ont au plus six
// décimales.
export function sameDecimal(left: number, right: number): boolean {
  return Math.abs(left - right) < 1e-9;
}
