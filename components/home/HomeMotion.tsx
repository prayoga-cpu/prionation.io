"use client";

import { useEffect, useRef } from "react";
import { m } from "framer-motion";
import { fadeUp } from "@/lib/motion";

/** Wraps a homepage section with the whileInView reveal. Its children can be
 *  server components: only this wrapper hydrates. */
export function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <m.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </m.div>
  );
}

/** Desktop-only cursor glow that follows the mouse */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="pn-cursor-glow hidden lg:block"
      style={{ opacity: 0.18 }}
      aria-hidden="true"
    />
  );
}
