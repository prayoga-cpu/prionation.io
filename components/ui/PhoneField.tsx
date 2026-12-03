"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { Icon } from "../icons";
import {
  ALL_COUNTRIES,
  PREFERRED_COUNTRIES,
  applyInput,
  findCountry,
  guessCountry,
  normalise,
  type Country,
  type PhoneValue,
} from "@/lib/forms/phone";

/**
 * Phone number field: a country picker (flag and calling code) next to the
 * number. Used by every form that asks for a phone or WhatsApp number.
 *
 * - The country starts as a guess from the visitor's time zone, browser
 *   language and page language, and the visitor can change it. The list is
 *   searchable by name, country code or calling code, in the page's language.
 * - A number typed or pasted with its own code ("+62 812…", "0033 6…") moves
 *   the picker to that country and keeps only the rest in the input.
 * - The picker follows the WAI-ARIA combobox pattern: the button opens a
 *   dialog-less popover whose search box owns the listbox, so arrows, Home,
 *   End, Enter and Escape work and a screen reader hears the active option.
 * - The list is drawn in a layer on top of the page (a portal on <body>) and
 *   placed against the viewport, so a card with clipped corners or a modal
 *   cannot cut it. It opens upward when there is more room above the field.
 * - Flags are local SVG files (public/flags), not emoji: Windows does not draw
 *   flag emoji. Only the flags scrolled into view are fetched.
 *
 * The parent owns the value (`PhoneValue`) and reads the calling code with
 * `usePhoneCountry`. The rules for what gets sent live in lib/forms/phone.ts.
 */

const noop = () => () => {};

/** The country to show while `value.country` is still "". Server and first
 *  client render agree on the page-language default; the browser's own hints
 *  apply right after hydration, without a state update in an effect. */
function useGuessedCountry(): string {
  const locale = useLocale();
  return useSyncExternalStore(
    noop,
    () =>
      guessCountry(
        locale,
        Intl.DateTimeFormat().resolvedOptions().timeZone,
        typeof navigator === "undefined" ? [] : navigator.languages,
      ),
    () => guessCountry(locale),
  );
}

/** The country a phone value currently means, chosen or guessed. */
export function usePhoneCountry(value: PhoneValue): Country {
  const guessed = useGuessedCountry();
  return findCountry(value.country) ?? findCountry(guessed) ?? ALL_COUNTRIES[0];
}

// The flag sits next to the country name or inside a labelled button, so it is
// hidden from screen readers; the alt text is there for crawlers.
function Flag({ iso, name }: { iso: string; name: string }) {
  return (
    // Tiny local SVGs: next/image would add a wrapper and a loader for nothing.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/flags/${iso.toLowerCase()}.svg`}
      alt={name}
      aria-hidden="true"
      width={20}
      height={14}
      loading="lazy"
      decoding="async"
      className="h-[14px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-white/10"
    />
  );
}

type Item = Country & { name: string; search: string };

// 16px on a phone: below that, iOS Safari zooms the page in when a field is focused.
const FIELD_CLS =
  "bg-transparent text-white font-sans text-[16px] sm:text-[15px] py-3 border-0 border-b rounded-none outline-none transition-colors duration-fast";

export function PhoneField({
  value,
  onChange,
  invalid = false,
  id,
  ariaLabel,
  placeholder,
}: {
  value: PhoneValue;
  onChange: (next: PhoneValue) => void;
  invalid?: boolean;
  id?: string;
  /** Accessible name of the number input, e.g. "WhatsApp number". */
  ariaLabel: string;
  /** Builds the placeholder from the country's example number. */
  placeholder?: (example: string) => string;
}) {
  const t = useTranslations("PhoneField");
  const locale = useLocale();
  const country = usePhoneCountry(value);
  const uid = useId();
  const listId = `${uid}-list`;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const numberRef = useRef<HTMLInputElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  // Every country, named and sorted in the page's language.
  const all = useMemo<Item[]>(() => {
    let names: Intl.DisplayNames | undefined;
    try {
      names = new Intl.DisplayNames([locale], { type: "region" });
    } catch {
      names = undefined;
    }
    const nameOf = (iso: string) => {
      try {
        return names?.of(iso) ?? iso;
      } catch {
        return iso;
      }
    };
    return ALL_COUNTRIES.map((c) => {
      const name = nameOf(c.iso);
      return { ...c, name, search: normalise(name) };
    }).sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [locale]);

  const preferred = useMemo(
    () =>
      PREFERRED_COUNTRIES.map((iso) => all.find((c) => c.iso === iso)).filter(
        (c): c is Item => Boolean(c),
      ),
    [all],
  );

  // With no search: the preferred countries, then everything. `splitAt` is
  // where the divider goes.
  const { items, splitAt } = useMemo(() => {
    const q = normalise(query);
    if (!q) return { items: [...preferred, ...all], splitAt: preferred.length };
    const digits = q.replace(/\D/g, "");
    const hits = all.filter(
      (c) =>
        c.search.includes(q) ||
        c.iso.toLowerCase() === q ||
        (digits !== "" && c.dial.startsWith(digits)),
    );
    return { items: hits, splitAt: -1 };
  }, [all, preferred, query]);

  const close = (focusTrigger: boolean) => {
    setOpen(false);
    setQuery("");
    if (focusTrigger) triggerRef.current?.focus();
  };

  const openList = () => {
    setQuery("");
    // Start on the current country; it is in the preferred block or below it.
    const start = [...preferred, ...all].findIndex((c) => c.iso === country.iso);
    setActive(Math.max(start, 0));
    setOpen(true);
  };

  const choose = (item: Country) => {
    // A half-typed "+3" in the input belonged to the old way of choosing.
    const national = value.national.startsWith("+") ? "" : value.national;
    onChange({ country: item.iso, national });
    close(false);
    numberRef.current?.focus();
  };

  // Focus the search box when the list opens, and close on an outside press.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!rootRef.current?.contains(target) && !popRef.current?.contains(target)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Place the list under the field, or above it when there is more room
  // there, and keep it on screen while the page scrolls or resizes. Written
  // straight to the element: it is layout, not state.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const root = rootRef.current;
      const pop = popRef.current;
      const list = listRef.current;
      if (!root || !pop || !list) return;
      const GAP = 8;
      const EDGE = 12;
      const SEARCH = 56; // search row and list padding
      const rect = root.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const width = Math.min(340, vw - EDGE * 2);
      const below = vh - rect.bottom - GAP - EDGE;
      const above = rect.top - GAP - EDGE;
      const up = below < 220 && above > below;
      pop.style.width = `${width}px`;
      pop.style.left = `${Math.max(EDGE, Math.min(rect.left, vw - width - EDGE))}px`;
      pop.style.top = up ? "auto" : `${rect.bottom + GAP}px`;
      pop.style.bottom = up ? `${vh - rect.top + GAP}px` : "auto";
      list.style.maxHeight = `${Math.max(120, Math.min(260, (up ? above : below) - SEARCH))}px`;
      pop.style.visibility = "visible";
    };
    place();
    window.addEventListener("resize", place);
    // Capture: the field may sit inside a scrolling panel, not only the page.
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  // Keep the active option in view while moving with the keyboard.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const last = items.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => (i >= last ? 0 : i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => (i <= 0 ? last : i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(Math.max(last, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (items[active]) choose(items[active]);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        close(true);
        break;
      case "Tab":
        close(false);
        break;
    }
  };

  const border = invalid ? "border-accent" : "border-line-soft";
  const example = country.example;

  return (
    <div ref={rootRef} className="relative flex items-end gap-3">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={t("country", { country: all.find((c) => c.iso === country.iso)?.name ?? country.iso, code: country.dial })}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            openList();
          }
        }}
        className={`${FIELD_CLS} ${border} flex shrink-0 cursor-pointer items-center gap-2 pr-1 focus-visible:border-accent ${open ? "border-accent" : ""}`}
      >
        <Flag iso={country.iso} name={all.find((c) => c.iso === country.iso)?.name ?? country.iso} />
        <span className="tabular-nums">+{country.dial}</span>
        <span className={`text-muted transition-transform duration-fast ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron-down" size={12} />
        </span>
      </button>

      <input
        ref={numberRef}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={value.national}
        aria-label={ariaLabel}
        aria-invalid={invalid}
        placeholder={placeholder ? placeholder(example) : example}
        onChange={(e) => onChange(applyInput(e.target.value, { country: country.iso, national: value.national }))}
        className={`${FIELD_CLS} ${border} min-w-0 flex-1 placeholder:text-muted focus:border-accent`}
      />

      {open && createPortal(
        <div
          ref={popRef}
          style={{ visibility: "hidden" }}
          className="fixed z-[300] overflow-hidden rounded-2xl border border-line-soft bg-card shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          <div className="border-b border-line-soft px-4">
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={items[active] ? `${uid}-opt-${active}` : undefined}
              aria-label={t("search")}
              placeholder={t("search")}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKeyDown}
              className="w-full bg-transparent py-3 font-sans text-[16px] sm:text-[14px] text-white outline-none placeholder:text-muted"
            />
          </div>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={t("list")}
            className="m-0 list-none overflow-y-auto overscroll-contain p-1.5"
          >
            {items.length === 0 && (
              <li role="presentation" className="px-3 py-4 text-center text-[13px] text-muted">
                {t("empty")}
              </li>
            )}
            {items.flatMap((item, i) => [
              i === splitAt ? (
                <li key="divider" role="presentation" className="mx-3 my-1.5 border-t border-line-soft" />
              ) : null,
              <li
                key={`${i < splitAt ? "p" : "a"}-${item.iso}`}
                id={`${uid}-opt-${i}`}
                data-index={i}
                role="option"
                aria-selected={item.iso === country.iso}
                onPointerMove={() => setActive(i)}
                // Keep focus in the search box so the keyboard keeps working.
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] ${
                  i === active ? "bg-white/[0.07] text-white" : "text-soft"
                }`}
              >
                <Flag iso={item.iso} name={item.name} />
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                <span className="shrink-0 tabular-nums text-muted">+{item.dial}</span>
                {item.iso === country.iso && (
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                )}
              </li>,
            ])}
          </ul>
        </div>,
        document.body,
      )}
    </div>
  );
}
