"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

// A submit button that shows it is working and cannot be pressed twice. On a
// phone a slow answer looks like a dead button, and a second tap would record
// a message or a reply twice.
export function SubmitButton({
  children, className, pending: label = "Saving…", name, value, disabled, confirm,
}: { children: ReactNode; className: string; pending?: string; name?: string; value?: string; disabled?: boolean; confirm?: string }) {
  const { pending, data } = useFormStatus();
  // With several submit buttons in one form, only the one pressed says "Saving…".
  const mine = pending && (name === undefined || data?.get(name) === value);
  return (
    <button type="submit" name={name} value={value} disabled={disabled || pending} aria-busy={mine || undefined} className={className} onClick={confirm ? (e) => { if (!window.confirm(confirm)) e.preventDefault(); } : undefined}>
      {mine ? label : children}
    </button>
  );
}
