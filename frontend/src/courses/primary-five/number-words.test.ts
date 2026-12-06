import { describe, expect, it } from "vitest";

import { decimalPlaces, formatNumber, numberToWordsEn, numberToWordsFr, parseDecimal, sameDecimal } from "./number-words";

describe("numberToWordsFr (jusqu'au million)", () => {
  it("lit les nombres à six chiffres par tranches", () => {
    expect(numberToWordsFr(604018)).toBe("six cent quatre mille dix-huit");
    expect(numberToWordsFr(275106)).toBe("deux cent soixante-quinze mille cent six");
    expect(numberToWordsFr(830042)).toBe("huit cent trente mille quarante-deux");
  });

  it("n'accorde ni cent ni vingt devant mille", () => {
    expect(numberToWordsFr(200000)).toBe("deux cent mille");
    expect(numberToWordsFr(80000)).toBe("quatre-vingt mille");
    expect(numberToWordsFr(380000)).toBe("trois cent quatre-vingt mille");
    expect(numberToWordsFr(880080)).toBe("huit cent quatre-vingt mille quatre-vingts");
  });

  it("écrit mille sans « un » et le million", () => {
    expect(numberToWordsFr(1000)).toBe("mille");
    expect(numberToWordsFr(1000000)).toBe("un million");
    expect(numberToWordsFr(999999)).toBe("neuf cent quatre-vingt-dix-neuf mille neuf cent quatre-vingt-dix-neuf");
  });

  it("refuse une valeur hors de 0 à 1 000 000", () => {
    expect(() => numberToWordsFr(1000001)).toThrow(RangeError);
    expect(() => numberToWordsFr(-1)).toThrow(RangeError);
  });
});

describe("numberToWordsEn", () => {
  it("writes six-digit numbers and one million", () => {
    expect(numberToWordsEn(604018)).toBe("six hundred and four thousand and eighteen");
    expect(numberToWordsEn(275106)).toBe("two hundred and seventy-five thousand one hundred and six");
    expect(numberToWordsEn(1000000)).toBe("one million");
  });
});

describe("formatNumber", () => {
  it("groupe les milliers par une espace fine insécable et garde la virgule décimale en français", () => {
    expect(formatNumber(245368, "fr")).toBe("245\u202f368");
    expect(formatNumber(2.45, "fr")).toBe("2,45");
    expect(formatNumber(1000000, "fr")).toBe("1\u202f000\u202f000");
    expect(formatNumber(0.000045, "fr")).toBe("0,000045");
  });

  it("uses commas and a decimal point in English", () => {
    expect(formatNumber(245368, "en")).toBe("245,368");
    expect(formatNumber(6252.5, "en", 2)).toBe("6,252.50");
  });

  it("force les décimales d'un montant", () => {
    expect(formatNumber(6252.5, "fr", 2)).toBe("6\u202f252,50");
    expect(decimalPlaces(6252.5)).toBe(1);
    expect(decimalPlaces(14)).toBe(0);
  });
});

describe("parseDecimal", () => {
  it("accepte la virgule, le point et les espaces entre les milliers", () => {
    expect(parseDecimal("6,35")).toBe(6.35);
    expect(parseDecimal("6.35")).toBe(6.35);
    expect(parseDecimal("301 235")).toBe(301235);
    expect(parseDecimal("6\u202f252,5")).toBe(6252.5);
    expect(parseDecimal(" 12 ")).toBe(12);
  });

  it("refuse les écritures douteuses", () => {
    expect(parseDecimal("")).toBeNaN();
    expect(parseDecimal("6,3,5")).toBeNaN();
    expect(parseDecimal("douze")).toBeNaN();
    expect(parseDecimal("12a")).toBeNaN();
  });

  it("compare des décimaux sans piège d'arrondi", () => {
    expect(sameDecimal(0.1 + 0.2, 0.3)).toBe(true);
    expect(sameDecimal(6.48 + 2.7, 9.18)).toBe(true);
    expect(sameDecimal(9.18, 9.19)).toBe(false);
  });
});
