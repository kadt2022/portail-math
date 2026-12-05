import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { buildSearchEntries, searchEntries, type SearchEntry } from "./search-index";
import styles from "./HeaderSearch.module.css";

// Recherche de l'en-tête (cours, jeux, pages). Combobox accessible : flèches pour parcourir, Entrée pour ouvrir,
// Échap pour fermer. Le filtrage est local : aucun appel réseau, aucun compte.
export function HeaderSearch() {
  const { t, i18n } = useTranslation("common");
  const { t: tGames } = useTranslation("games");
  const navigate = useNavigate();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps -- la langue change les libellés : on reconstruit alors l'index.
  const entries = useMemo(() => buildSearchEntries((key) => t(key), (key) => tGames(key)), [i18n.language]);
  const results = useMemo(() => searchEntries(entries, query), [entries, query]);
  const hasQuery = query.trim().length > 0;
  const expanded = open && hasQuery;

  useEffect(() => {
    if (!expanded) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [expanded]);

  function openEntry(target: SearchEntry | undefined) {
    if (!target) return;
    if (target.external) {
      window.location.assign(target.to);
    } else {
      navigate(target.to);
    }
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      setOpen(true);
      setActive((current) => (current + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length > 0) {
      event.preventDefault();
      setActive((current) => (current - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      openEntry(results[active] ?? results[0]);
    } else if (event.key === "Escape") {
      if (expanded) setOpen(false);
      else setQuery("");
    }
  }

  return (
    <div ref={rootRef} className={styles.search} role="search">
      <svg className={styles.icon} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder={t("headerSearch.placeholder")}
        aria-label={t("headerSearch.label")}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && results.length > 0 ? `${listId}-${active}` : undefined}
      />

      <p className={styles.visuallyHidden} role="status">
        {expanded ? t("headerSearch.count", { count: results.length }) : ""}
      </p>

      {expanded ? (
        <ul id={listId} className={styles.list} role="listbox" aria-label={t("headerSearch.results")}>
          {results.length === 0 ? (
            <li className={styles.empty} role="presentation">{t("headerSearch.empty", { query: query.trim() })}</li>
          ) : (
            results.map((result, index) => (
              <li
                key={result.id}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                className={index === active ? `${styles.option} ${styles.optionActive}` : styles.option}
                onMouseEnter={() => setActive(index)}
                // mouseDown garde le focus sur le champ : le clic n'est pas annulé par la fermeture au blur.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => openEntry(result)}
                // Le focus reste dans le champ (combobox) ; cet écouteur couvre aussi un focus qui atterrirait sur l'option.
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openEntry(result);
                  }
                }}
              >
                <span className={styles.optionLabel}>{result.label}</span>
                <span className={styles.optionGroup}>{t(`headerSearch.groups.${result.group}`)}</span>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
