"use client";

import type { PointerEvent } from "react";

export function usePointerTilt() {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--tag-rotate-x", `${(0.5 - y) * 10}deg`);
    event.currentTarget.style.setProperty("--tag-rotate-y", `${(x - 0.5) * 12}deg`);
    event.currentTarget.style.setProperty("--tag-glint-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--tag-glint-y", `${y * 100}%`);
  };

  const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tag-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--tag-rotate-y", "0deg");
    event.currentTarget.style.setProperty("--tag-glint-x", "50%");
    event.currentTarget.style.setProperty("--tag-glint-y", "50%");
  };

  return { onPointerMove, onPointerLeave };
}
