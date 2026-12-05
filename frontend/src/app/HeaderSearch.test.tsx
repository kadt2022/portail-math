import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";

import { HeaderSearch } from "./HeaderSearch";

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>;
}

function renderSearch() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <HeaderSearch />
      <Routes>
        <Route path="*" element={<Where />} />
      </Routes>
    </MemoryRouter>,
  );
}

const field = () => screen.getByRole("combobox", { name: /rechercher un cours, un jeu ou une page/i });

describe("Recherche de l'en-tête", () => {
  it("n'affiche aucune liste tant que rien n'est tapé", () => {
    renderSearch();
    expect(screen.getByRole("search")).toBeInTheDocument();
    expect(field()).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("propose un cours, sans tenir compte des accents, et l'ouvre avec Entrée", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(field(), "3e");

    expect(field()).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("option", { name: /3e primaire/i })).toBeInTheDocument();
    await user.keyboard("{Enter}");

    expect(screen.getByTestId("where")).toHaveTextContent("/apprentissages/primaire/3/mathematiques");
    expect(field()).toHaveValue("");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("trouve une page et l'ouvre au clic", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(field(), "exetat");
    await user.click(screen.getAllByRole("option")[0]);

    expect(screen.getByTestId("where")).toHaveTextContent("/exetat");
  });

  it("se parcourt aux flèches et indique l'option active", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(field(), "primaire");
    const options = screen.getAllByRole("option");
    expect(options.length).toBeGreaterThan(1);
    expect(options[0]).toHaveAttribute("aria-selected", "true");

    await user.keyboard("{ArrowDown}");
    expect(options[1]).toHaveAttribute("aria-selected", "true");
    expect(field()).toHaveAttribute("aria-activedescendant", options[1].id);

    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(screen.getAllByRole("option").at(-1)).toHaveAttribute("aria-selected", "true");
  });

  it("dit clairement quand rien ne correspond", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(field(), "zzzzzz");

    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText(/aucun résultat pour « zzzzzz »/i)).toBeInTheDocument();
    await user.keyboard("{Enter}");
    expect(screen.getByTestId("where")).toHaveTextContent("/");
  });

  it("Échap ferme la liste, puis efface la saisie", async () => {
    const user = userEvent.setup();
    renderSearch();

    await user.type(field(), "jeux");
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(field()).toHaveValue("jeux");

    await user.keyboard("{Escape}");
    expect(field()).toHaveValue("");
  });
});
