"use client";

import { useCallback, useSyncExternalStore } from "react";
import { readView, subscribeView, writeView } from "@/lib/ui/view-store";

/**
 * useState that survives a reload: the value is kept in the browser under
 * `key`. The server and the first paint use `initial`, then the saved value
 * takes over. `valid` rejects a saved value that no longer makes sense.
 */
export function useRemembered<T extends string | boolean | number>(
  key: string,
  initial: T,
  valid?: (v: T) => boolean,
): [T, (next: T | ((prev: T) => T)) => void] {
  const raw = useSyncExternalStore(subscribeView, () => readView(key), () => null);
  const value = parse(raw, initial, valid);
  const set = useCallback((next: T | ((prev: T) => T)) => {
    const prev = parse(readView(key), initial, valid);
    writeView(key, JSON.stringify(typeof next === "function" ? next(prev) : next));
  }, [key, initial, valid]);
  return [value, set];
}

function parse<T>(raw: string | null, initial: T, valid?: (v: T) => boolean): T {
  if (raw === null) return initial;
  try {
    const v = JSON.parse(raw) as T;
    return typeof v === typeof initial && (!valid || valid(v)) ? v : initial;
  } catch { return initial; }
}
