import { describe, expect, it } from "vitest";

import { gameCatalogue, playableGames } from "../games/game-catalogue";
import { PRIMARY_COURSES } from "./course-navigation";
import { navigationLinks } from "./navigation";
import { buildSearchEntries, normalizeSearchText, searchEntries, type SearchEntry } from "./search-index";

function sample(id: string, label: string, group: SearchEntry["group"] = "pages", extra = ""): SearchEntry {
  return { id, to: `/${id}`, label, group, haystack: normalizeSearchText(`${label} ${extra}`) };
}

describe("normalizeSearchText", () => {
  it("retire les accents, les majuscules et la ponctuation d'apostrophe", () => {
    expect(normalizeSearchText("  Préparer l’EXETAT ")).toBe("preparer l exetat");
    expect(normalizeSearchText("Où  est  Léo ?")).toBe("ou est leo ?");
  });
});

describe("searchEntries", () => {
  const entries = [
    sample("jeux", "Jeux", "pages"),
    sample("leo", "Conduire avec Léo", "games", "jeu de conduite"),
    sample("c3", "3e primaire", "courses", "mathématiques"),
    sample("exetat", "Préparer l'EXETAT", "pages"),
  ];

  it("ne renvoie rien pour une saisie vide ou faite d'espaces", () => {
    expect(searchEntries(entries, "")).toEqual([]);
    expect(searchEntries(entries, "   ")).toEqual([]);
  });

  it("ignore les accents : « preparer » trouve « Préparer l'EXETAT »", () => {
    expect(searchEntries(entries, "preparer").map((item) => item.id)).toEqual(["exetat"]);
    expect(searchEntries(entries, "LEO").map((item) => item.id)).toEqual(["leo"]);
  });

  it("exige tous les mots et cherche aussi dans les mots-clés", () => {
    expect(searchEntries(entries, "jeu conduite").map((item) => item.id)).toEqual(["leo"]);
    expect(searchEntries(entries, "jeu zzz")).toEqual([]);
    expect(searchEntries(entries, "mathematiques").map((item) => item.id)).toEqual(["c3"]);
  });

  it("place d'abord les libellés qui commencent par la saisie, puis ceux d'un mot, puis le reste", () => {
    const list = [sample("a", "Mes jeux de calcul"), sample("b", "Jeux", "pages"), sample("c", "Atelier", "games", "jeux libres")];
    expect(searchEntries(list, "jeux").map((item) => item.id)).toEqual(["b", "a", "c"]);
  });

  it("limite le nombre de résultats", () => {
    const many = Array.from({ length: 20 }, (_, index) => sample(`p${index}`, `Page ${index}`));
    expect(searchEntries(many, "page")).toHaveLength(8);
    expect(searchEntries(many, "page", 3)).toHaveLength(3);
  });
});

describe("buildSearchEntries", () => {
  const entries = buildSearchEntries((key) => key, (key) => key);

  it("indexe les cours disponibles, les jeux jouables et les pages, sans doublon d'identifiant", () => {
    const available = PRIMARY_COURSES.filter((course) => course.availability === "available");
    expect(entries.filter((item) => item.group === "courses")).toHaveLength(available.length);
    expect(entries.filter((item) => item.group === "games")).toHaveLength(playableGames.length);
    expect(entries.filter((item) => item.group === "pages")).toHaveLength(navigationLinks.length + 2);
    expect(new Set(entries.map((item) => item.id)).size).toBe(entries.length);
  });

  it("n'indexe ni les cours ni les jeux qui ne sont pas encore ouverts", () => {
    const comingSoonGames = gameCatalogue.filter((game) => game.availability === "coming-soon");
    for (const game of comingSoonGames) expect(entries.some((item) => item.to === game.href)).toBe(false);
    for (const course of PRIMARY_COURSES.filter((item) => item.availability !== "available")) {
      expect(entries.some((item) => item.to === course.route)).toBe(false);
    }
  });
});

describe("jeux autonomes dans la recherche", () => {
  it("marque les jeux HTML hors de l'application pour qu'ils s'ouvrent par une vraie navigation", () => {
    const entries = buildSearchEntries((key) => key, (key) => key);
    for (const game of playableGames) {
      const found = entries.find((candidate) => candidate.id === `game-${game.id}`);
      expect(found?.external ?? false).toBe(game.availability !== "react");
    }
    expect(entries.some((candidate) => candidate.external && candidate.to.startsWith("/games/"))).toBe(true);
  });
});
