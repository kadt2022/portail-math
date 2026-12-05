// Recherche de l'en-tête : un petit index local (pages, cours disponibles, jeux jouables), sans appel réseau ni compte.
// Les libellés sont résolus au moment de la construction, donc ils suivent la langue active.

import { playableGames } from "../games/game-catalogue";
import { PRIMARY_COURSES } from "./course-navigation";
import { navigationLinks } from "./navigation";

export type SearchGroup = "courses" | "games" | "pages";

export interface SearchEntry {
  id: string;
  to: string;
  label: string;
  group: SearchGroup;
  /** Texte normalisé dans lequel on cherche : libellé, précision et mots-clés. */
  haystack: string;
  /** Jeu autonome (page HTML hors de l'application React) : il s'ouvre par une vraie navigation, pas par le routeur. */
  external?: boolean;
}

type Translate = (key: string) => string;

/** Minuscules, sans accents ni espaces superflus : « Préparer l'EXETAT » et « preparer l exetat » se rejoignent. */
export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function entry(id: string, to: string, label: string, group: SearchGroup, ...extra: string[]): SearchEntry {
  return { id, to, label, group, haystack: normalizeSearchText([label, ...extra].join(" ")) };
}

export function buildSearchEntries(tCommon: Translate, tGames: Translate): SearchEntry[] {
  const courses = PRIMARY_COURSES.filter((course) => course.availability === "available").map((course) =>
    entry(`course-${course.id}`, course.route, tCommon(course.labelKey), "courses", "mathématiques cours primaire"),
  );

  const games = playableGames.map((game) => ({
    ...entry(`game-${game.id}`, game.href, tGames(game.nameKey), "games", tGames(game.taglineKey), "jeu game"),
    external: game.availability !== "react",
  }));

  const pages = [
    ...navigationLinks.map((link) => entry(`page-${link.to}`, link.to, tCommon(link.labelKey), "pages")),
    entry("page-tests", "/parcours-libre/tests", tCommon("freePathMenu.tests"), "pages", tCommon("freePathMenu.label")),
    entry("page-exams", "/parcours-libre/examens", tCommon("freePathMenu.exams"), "pages", tCommon("freePathMenu.label"), "exetat"),
  ];

  return [...courses, ...games, ...pages];
}

const GROUP_ORDER: Record<SearchGroup, number> = { courses: 0, games: 1, pages: 2 };

/** Tous les mots tapés doivent se retrouver ; les libellés qui commencent par la saisie passent en premier. */
export function searchEntries(entries: readonly SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const tokens = normalizeSearchText(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return [];

  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const candidate of entries) {
    if (!tokens.every((token) => candidate.haystack.includes(token))) continue;
    const label = normalizeSearchText(candidate.label);
    let score = 2;
    if (label.startsWith(tokens.join(" "))) score = 0;
    else if (tokens.every((token) => label.split(" ").some((word) => word.startsWith(token)))) score = 1;
    scored.push({ entry: candidate, score });
  }

  return scored
    .sort((a, b) => a.score - b.score || GROUP_ORDER[a.entry.group] - GROUP_ORDER[b.entry.group])
    .slice(0, limit)
    .map((item) => item.entry);
}
