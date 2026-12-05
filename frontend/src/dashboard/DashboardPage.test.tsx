import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrowserRouter } from "react-router-dom";

import { PRIMARY_COURSES } from "../app/course-navigation";
import { DashboardPage } from "./DashboardPage";

function renderDashboard() {
  return render(<BrowserRouter><DashboardPage /></BrowserRouter>);
}

describe("Tableau de bord", () => {
  it("présente les deux parcours sans l’ancien titre introductif", () => {
    renderDashboard();
    expect(screen.queryByRole("heading", { level: 1, name: "Choisis ta classe" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Parcours primaire" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Parcours secondaire" })).toBeInTheDocument();
  });

  it("relie les quatre niveaux disponibles aux vraies routes des cours", () => {
    renderDashboard();
    const primary=screen.getByRole("region", { name: "Parcours primaire" });
    const links=within(primary).getAllByRole("link");
    expect(links).toHaveLength(4);
    PRIMARY_COURSES.filter(course => course.availability === "available").forEach((course,index) => {
      expect(links[index]).toHaveAttribute("href",course.route);
    });
  });

  it("affiche les niveaux en préparation sans faux lien", () => {
    renderDashboard();
    const primary=screen.getByRole("region", { name: "Parcours primaire" });
    const secondary=screen.getByRole("region", { name: "Parcours secondaire" });
    expect(primary.querySelectorAll('[aria-disabled="true"]')).toHaveLength(2);
    expect(secondary.querySelectorAll('[aria-disabled="true"]')).toHaveLength(1);
    expect(within(secondary).queryByRole("link")).not.toBeInTheDocument();
    expect(within(secondary).getByText("Bientôt disponible")).toBeInTheDocument();
    expect(within(secondary).getByText("De la 1re à la 6e secondaire")).toBeInTheDocument();
  });

  it("accueille sans prénom ni compte et propose les jeux", () => {
    renderDashboard();
    expect(screen.getByText("Prêt(e) à apprendre, jouer et progresser ?")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Découvrir les jeux" })).toHaveAttribute("href", "/jeux");
  });

  it("ouvre les jeux, le parcours libre et la progression depuis les accès rapides", () => {
    renderDashboard();
    expect(screen.getByRole("link", { name: /jeux éducatifs/i })).toHaveAttribute("href", "/jeux");
    expect(screen.getByRole("link", { name: /parcours libre/i })).toHaveAttribute("href", "/parcours-libre");
    expect(screen.getByRole("link", { name: /ma progression/i })).toHaveAttribute("href", "/progression");
  });

  it("garde l'accès aux jeux et à l'EXETAT dans les bannières", () => {
    renderDashboard();
    expect(screen.getByRole("link", { name: /voir les jeux/i })).toHaveAttribute("href", "/jeux");
    expect(screen.getAllByRole("link", { name: /commencer/i }).some((link) => link.getAttribute("href") === "/exetat")).toBe(true);
  });
});
