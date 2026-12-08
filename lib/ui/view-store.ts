// Small key/value store behind the "remember my view" behaviour of the internal
// dashboards. Values live in localStorage so they survive a reload and a closed
// tab; a copy in memory keeps things working where storage is refused (private
// windows) and lets components subscribe to changes.

const PREFIX = "pn-view:";
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

export function readView(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try { return window.localStorage.getItem(PREFIX + key); } catch { return null; }
}

export function writeView(key: string, value: string, announce = true): void {
  if (readView(key) === value) return;
  memory.set(key, value);
  try { window.localStorage.setItem(PREFIX + key, value); } catch { /* storage refused: memory still holds it */ }
  if (announce) listeners.forEach((l) => l());
}

export function subscribeView(listener: () => void): () => void {
  // Another tab changed something: drop the copies so the next read is fresh.
  const onStorage = (e: StorageEvent) => {
    if (e.key && !e.key.startsWith(PREFIX)) return;
    memory.clear();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
