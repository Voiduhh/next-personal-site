import type { ReactNode } from "react";

type PixelCardProps = {
  eyebrow: string;
  title: string;
  description: ReactNode;
  tags?: string[];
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

  return (
    <article className={`stop-card pixel-card ${className}`}>
      <p>{eyebrow}</p>
      <Title>{title}</Title>
      <div className="card-copy">{description}</div>
      {tags && tags.length > 0 ? (
        <ul className="example-tags" aria-label={`${title} tags`}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
