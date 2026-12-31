"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type HorizontalCarouselProps = {
  children: ReactNode;
  itemSelector: string;
  className?: string;
  viewportClassName?: string;
  controlsClassName?: string;
  scrollSelector?: string;
  gap?: number;
  previousLabel?: string;
  nextLabel?: string;
};

export default function HorizontalCarousel({
  children,
  itemSelector,
  className = "",
  viewportClassName = "",
  controlsClassName = "",
  scrollSelector,
  gap = 18,
  previousLabel = "Previous",
  nextLabel = "Next",
}: HorizontalCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const scrollElement = scrollSelector
      ? viewport?.querySelector<HTMLElement>(scrollSelector)
      : viewport;
    if (!scrollElement) return;

    const updateScrollState = () => {
      const maxScroll = scrollElement.scrollWidth - scrollElement.clientWidth;
      setAtStart(scrollElement.scrollLeft <= 1);
      setAtEnd(maxScroll <= 1 || scrollElement.scrollLeft >= maxScroll - 1);
    };

    const frame = requestAnimationFrame(updateScrollState);
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(scrollElement);
    scrollElement.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      scrollElement.removeEventListener("scroll", updateScrollState);
    };
  }, [children, scrollSelector]);

  const move = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    const scrollElement = scrollSelector
      ? viewport?.querySelector<HTMLElement>(scrollSelector)
      : viewport;
    const item = scrollElement?.querySelector<HTMLElement>(itemSelector);
    if (!scrollElement || !item) return;

    scrollElement.scrollBy({
      left: direction * (item.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className={className}>
      <div ref={viewportRef} className={viewportClassName}>
        {children}
      </div>
      <div className={controlsClassName} aria-label="Carousel controls">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={atStart}
          aria-label={previousLabel}
        >
          &larr;
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={atEnd}
          aria-label={nextLabel}
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}
