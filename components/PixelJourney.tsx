"use client";

import { useEffect, useRef, useState } from "react";

function clamp(value: number, minimum = 0, maximum = 1) {
  return Math.min(maximum, Math.max(minimum, value));
}

export default function PixelJourney() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const stableScaleRef = useRef(0);
  const lastWidthRef = useRef(0);

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    };

    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScrollOrResize = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current =
        scrollable > 0 ? clamp(window.scrollY / scrollable) : 0;
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const image = new Image();
    imageRef.current = image;
    let animationFrame = 0;

    const draw = () => {
      const context = canvas.getContext("2d");
      if (!context || !image.naturalWidth) return;

      const bounds = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return;

      if (canvas.width !== Math.round(width * dpr) ||
          canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;
      context.clearRect(0, 0, width, height);

      context.filter = "blur(24px)";
      context.globalAlpha = 0.9;
      context.drawImage(
        image,
        0,
        0,
        image.naturalWidth,
        image.naturalHeight,
        0,
        0,
        width,
        height,
      );
      context.filter = "none";
      context.globalAlpha = 1;

      const calculateScale = () =>
        Math.min(
          Math.max(
            width / image.naturalWidth,
            height / image.naturalHeight,
          ),
          1.25,
        );
      let scale = calculateScale();

      if (width <= 640) {
        if (lastWidthRef.current !== width) {
          lastWidthRef.current = width;
          stableScaleRef.current = scale;
        }
        scale = stableScaleRef.current;
      }
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const x = (width - drawWidth) / 2;
      const overflowY = drawHeight - height;
      const y = overflowY > 0 ? -overflowY * progressRef.current : (height - drawHeight) / 2;

      context.drawImage(
        image,
        0,
        0,
        image.naturalWidth,
        image.naturalHeight,
        x,
        y,
        drawWidth,
        drawHeight,
      );
    };

    const scheduleDraw = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(draw);
    };
    image.onload = scheduleDraw;
    image.src =
      theme === "dark"
        ? "/pixel_lake_ohara_night.png"
        : "/pixel_lake_ohara.png";
    window.addEventListener("resize", scheduleDraw);

    const scrollDraw = () => requestAnimationFrame(draw);
    window.addEventListener("scroll", scrollDraw, { passive: true });

    return () => {
      image.onload = null;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", scheduleDraw);
      window.removeEventListener("scroll", scrollDraw);
    };
  }, [theme]);

  return (
    <div className="pixel-journey">
      <canvas ref={canvasRef} className="journey-background" aria-hidden="true" />
    </div>
  );
}
