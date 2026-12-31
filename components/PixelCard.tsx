"use client";

import Image from "next/image";
import type { PointerEvent, ReactNode } from "react";
import { usePointerTilt } from "../hooks/usePointerTilt";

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
  href?: string;
  linkLabel?: string;
  target?: "_blank";
  rel?: string;
};

export default function PixelCard({
  eyebrow,
  title,
  description,
  tags,
  className = "",
  titleTag = "h2",
  href,
  linkLabel = "Open link",
  target,
  rel,
}: PixelCardProps) {
  const Title = titleTag;
  const tilt = usePointerTilt();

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

  const content = (
    <>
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
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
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
      {href ? (
        <span className="pixel-card-link-affordance">
          {linkLabel} <span aria-hidden="true">↗</span>
        </span>
      ) : null}
    </>
  );

  const cardClassName = `stop-card pixel-card ${href ? "pixel-card-link" : ""} ${className}`;

  return href ? (
    <a
      className={cardClassName}
      href={href}
      target={target}
      rel={rel}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
    >
      {content}
    </a>
  ) : (
    <article
      className={cardClassName}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
    >
      {content}
    </article>
  );
}
