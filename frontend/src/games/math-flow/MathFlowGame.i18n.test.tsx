import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { i18next } from "../../i18n/i18n";
import gamesEn from "../../i18n/locales/en/games.json";
import gamesFr from "../../i18n/locales/fr/games.json";
import { FLOW_VARIANT_LIST } from "./flow-variants";
import { MathFlowGame } from "./MathFlowGame";

const SOURCE = readFileSync(join(process.cwd(), "src/games/math-flow/MathFlowGame.tsx"), "utf8");

function has(tree: unknown, path: string): boolean {
  let node = tree as Record<string, unknown> | undefined;
  for (const part of path.split(".")) {
    if (node === undefined || node === null || typeof node !== "object" || !(part in node)) return false;
    node = node[part] as Record<string, unknown>;
  }
  return true;
}

// Une clé de traduction brute, par exemple « addiFlow.player.sound.on » : jamais un libellé lisible.
const RAW_KEY = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9_]+){2,}$/;

describe("Jeux Flow : textes du lecteur", () => {
  // Couper le son est mémorisé dans le navigateur : sans remise à zéro, le test suivant démarrerait son coupé.
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(async () => {
    window.localStorage.clear();
    await i18next.changeLanguage("fr");
  });

  describe.each(FLOW_VARIANT_LIST)("$gameId", (variant) => {
    it.each([
      ["fr", "Son activé", "Son coupé"],
      ["en", "Sound on", "Sound off"],
    ])("le bouton du son affiche un libellé traduit (%s), puis son état coupé", async (language, on, off) => {
      await i18next.changeLanguage(language);
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <MathFlowGame variant={variant.id} />
        </MemoryRouter>,
      );
      const button = await screen.findByRole("button", { name: on });
      expect(within(button).getByText(on)).toBeInTheDocument();
      expect(button).toHaveAttribute("aria-pressed", "true");
      await user.click(button);
      const muted = screen.getByRole("button", { name: off });
      expect(within(muted).getByText(off)).toBeInTheDocument();
      expect(muted).toHaveAttribute("aria-pressed", "false");
    });

    it("aucun bouton du lecteur n'affiche une clé de traduction brute, en français comme en anglais", async () => {
      for (const language of ["fr", "en"]) {
        await i18next.changeLanguage(language);
        const { unmount } = render(
          <MemoryRouter>
            <MathFlowGame variant={variant.id} />
          </MemoryRouter>,
        );
        await screen.findAllByRole("button");
        const names = screen.getAllByRole("button").map((button) => (button.getAttribute("aria-label") ?? button.textContent ?? "").trim());
        for (const name of names) expect(name, `bouton « ${name} » (${language}, ${variant.gameId})`).not.toMatch(RAW_KEY);
        unmount();
      }
    });
  });

  it("toutes les clés du composant existent, en français et en anglais, pour chacun des quatre jeux", () => {
    const gameKeys = new Set<string>();
    for (const match of SOURCE.matchAll(/\bt\(\s*"(game\.[A-Za-z0-9_.]+)"/g)) gameKeys.add(match[1] as string);
    for (const match of SOURCE.matchAll(/\?\s*"(game\.[A-Za-z0-9_.]+)"\s*:\s*"(game\.[A-Za-z0-9_.]+)"/g)) {
      gameKeys.add(match[1] as string);
      gameKeys.add(match[2] as string);
    }
    const sharedKeys = new Set<string>();
    // Les textes partagés se lisent avec « translate » directement (sans la racine du jeu).
    for (const match of SOURCE.matchAll(/\btranslate\(\s*"([A-Za-z0-9_.]+)"/g)) sharedKeys.add(match[1] as string);
    // Clés construites (couleurs, étapes d'aide) : on vérifie toutes leurs valeurs possibles.
    for (const color of ["red", "yellow", "orange", "green", "purple", "brown", "grey"]) gameKeys.add(`game.colors.${color}`);
    for (const step of [1, 2, 3]) {
      gameKeys.add(`game.howTo.step${step}`);
      gameKeys.add(`game.howTo.step${step}Title`);
    }
    expect(gameKeys.size).toBeGreaterThan(30);
    expect([...sharedKeys]).toContain("player.sound.on");
    for (const [language, tree] of [["fr", gamesFr], ["en", gamesEn]] as const) {
      for (const variant of FLOW_VARIANT_LIST) {
        for (const key of gameKeys) expect(has(tree, `${variant.i18n}.${key}`), `${language} : ${variant.i18n}.${key}`).toBe(true);
      }
      // Les textes partagés vivent à la racine : jamais sous la racine d'un jeu.
      for (const key of sharedKeys) {
        expect(has(tree, key), `${language} : ${key}`).toBe(true);
        for (const variant of FLOW_VARIANT_LIST) expect(has(tree, `${variant.i18n}.${key}`), `${language} : ${variant.i18n}.${key} ne doit pas exister`).toBe(false);
      }
    }
  });
});
