"use client";

import Image from "next/image";
import type { PointerEvent, ReactNode } from "react";

type PixelTag = string | {
  label: string;
  iconSrc: string;
  iconAlt: string;
};

type PixelCardProps = {
  eyebrow: string;
  title: string;
  description: ReactNode;
  tags?: PixelTag[];
  className?: string;
  titleTag?: "h1" | "h2";
};

export default function PixelCard({
  eyebrow,
  title,
  description,
  tags,
  className = "",
  titleTag = "h2",
}: PixelCardProps) {
  const Title = titleTag;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty("--card-glint-x", `${x * 100}%`);
    card.style.setProperty("--card-glint-y", `${y * 100}%`);
  };

  const resetPointer = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--card-glint-x", "50%");
    event.currentTarget.style.setProperty("--card-glint-y", "50%");
  };

  return (
    <article
      className={`stop-card pixel-card ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
    >
      <span className="pixel-card-glint" aria-hidden="true" />
      <p>{eyebrow}</p>
      <Title>{title}</Title>
      <div className="card-copy">{description}</div>
      {tags && tags.length > 0 ? (
        <ul className="example-tags" aria-label={`${title} tags`}>
          {tags.map((tag) => {
            const label = typeof tag === "string" ? tag : tag.label;
            return (
            <li
              key={label}
              onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const bounds = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width;
                const y = (event.clientY - bounds.top) / bounds.height;
                event.currentTarget.style.setProperty("--tag-rotate-x", `${(0.5 - y) * 10}deg`);
                event.currentTarget.style.setProperty("--tag-rotate-y", `${(x - 0.5) * 12}deg`);
                event.currentTarget.style.setProperty("--tag-glint-x", `${x * 100}%`);
                event.currentTarget.style.setProperty("--tag-glint-y", `${y * 100}%`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--tag-rotate-x", "0deg");
                event.currentTarget.style.setProperty("--tag-rotate-y", "0deg");
                event.currentTarget.style.setProperty("--tag-glint-x", "50%");
                event.currentTarget.style.setProperty("--tag-glint-y", "50%");
              }}
            >
              <span className={typeof tag === "string" ? undefined : "skill-tag"}>
                {typeof tag === "string" ? (
                  tag
                ) : (
                  <>
                    <Image
                      src={tag.iconSrc}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      aria-hidden="true"
                    />
                    <span>{tag.label}</span>
                  </>
                )}
              </span>
            </li>
            );
          })}
        </ul>
      ) : null}
    </article>
  );
}
