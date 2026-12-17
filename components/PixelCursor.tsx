"use client";

import { useEffect, useRef } from "react";

type Particle = {
  element: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
};

export default function PixelCursor() {
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let lastSpawn = 0;

    const spawn = (x: number, y: number) => {
      const now = performance.now();
      if (now - lastSpawn < 28) return;
      lastSpawn = now;

      const offsetX = (Math.random() - 0.5) * 34;
      const offsetY = (Math.random() - 0.5) * 24;
      const particleX = x + offsetX;
      const particleY = y + offsetY;

      const element = document.createElement("span");
      element.className = "pixel-smoke";
      element.style.left = "0";
      element.style.top = "0";
      element.style.transform = `translate(${particleX}px, ${particleY}px)`;

      document.body.appendChild(element);
      particlesRef.current.push({
        element,
        x: particleX,
        y: particleY,
        vx: (Math.random() - 0.5) * 0.32,
        vy: -0.55 - Math.random() * 0.55,
        life: 1,
      });
    };

    const animate = () => {
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life -= 0.012;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy -= 0.002;

        particle.element.style.transform =
          `translate(${particle.x}px, ${particle.y}px)`;
        particle.element.style.opacity = `${particle.life}`;

        if (particle.life <= 0) {
          particle.element.remove();
          return false;
        }
        return true;
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      spawn(event.clientX, event.clientY);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frameRef.current);
      for (const particle of particlesRef.current) particle.element.remove();
      particlesRef.current = [];
    };
  }, []);

  return null;
}
