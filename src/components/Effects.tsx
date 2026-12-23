"use client";

import { useEffect } from "react";

/** Scroll reveal and cursor spotlight, without an animation library. */
export default function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", onMove, { passive: true });

    return () => {
      io.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div className="progress" aria-hidden />;
}
