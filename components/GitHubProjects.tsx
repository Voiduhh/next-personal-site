"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Repository = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  default_branch: string;
};

const languageIcons: Record<string, string> = {
  "C": "c/c-original",
  "C#": "csharp/csharp-original",
  "C++": "cplusplus/cplusplus-original",
  "CSS": "css3/css3-original",
  "Dart": "dart/dart-original",
  "Go": "go/go-original",
  "HTML": "html5/html5-original",
  "Java": "java/java-original",
  "JavaScript": "javascript/javascript-original",
  "Kotlin": "kotlin/kotlin-original",
  "PHP": "php/php-original",
  "Python": "python/python-original",
  "Ruby": "ruby/ruby-original",
  "Rust": "rust/rust-original",
  "Shell": "bash/bash-original",
  "Swift": "swift/swift-original",
  "TypeScript": "typescript/typescript-original",
  "Vue": "vuejs/vuejs-original",
};

function LanguageIcon({ language }: { language: string | null }) {
  const icon = language ? languageIcons[language] : undefined;

  if (!icon) {
    return (
      <span className="language-fallback" aria-label={language || "Other"}>
        {(language || "O").slice(0, 1).toUpperCase()}
      </span>
    );
  }

  return (
    <Image
      className="language-icon"
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
      alt={`${language} logo`}
      width={24}
      height={24}
      unoptimized
    />
  );
}

const projectIconExtensions = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
];

function RepositoryCard({ repository }: { repository: Repository }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [projectIcon, setProjectIcon] = useState<string | null>(null);
  const [iconRequested, setIconRequested] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || iconRequested) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIconRequested(true);
        observer.disconnect();
      },
      { rootMargin: "200px" },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [iconRequested]);

  useEffect(() => {
    if (!iconRequested) return;

    const loadProjectIcon = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/repos/voiduhh/${repository.name}/contents?ref=${encodeURIComponent(repository.default_branch)}`,
          { headers: { Accept: "application/vnd.github+json" } },
        );
        if (!response.ok) return;

        const entries = (await response.json()) as Array<{
          name: string;
          download_url: string | null;
        }>;
        const icon = entries.find((entry) => {
          const lowerName = entry.name.toLowerCase();
          return (
            lowerName.startsWith("project_icon") &&
            projectIconExtensions.some((extension) =>
              lowerName.endsWith(extension),
            )
          );
        });

        if (icon?.download_url) setProjectIcon(icon.download_url);
      } catch {
        // Repositories without a root project_icon simply omit the preview.
      }
    };

    loadProjectIcon();
  }, [iconRequested, repository.default_branch, repository.name]);

  return (
    <a
      ref={cardRef}
      className="repo-card"
      href={repository.html_url}
      target="_blank"
      rel="noreferrer"
    >
      <div className="repo-title-row">
        {projectIcon ? (
          <Image
            className="repo-project-icon"
            src={projectIcon}
            alt={`${repository.name} project icon`}
            width={96}
            height={96}
            unoptimized
          />
        ) : null}
        <strong>{repository.name}</strong>
      </div>
      {repository.description ? (
        <span>{repository.description}</span>
      ) : (
        <span>No description.</span>
      )}
      <small className="repo-meta">
        <span
          className="repo-language"
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width;
            const y = (event.clientY - bounds.top) / bounds.height;
            event.currentTarget.style.setProperty(
              "--tag-rotate-x",
              `${(0.5 - y) * 10}deg`,
            );
            event.currentTarget.style.setProperty(
              "--tag-rotate-y",
              `${(x - 0.5) * 12}deg`,
            );
            event.currentTarget.style.setProperty(
              "--tag-glint-x",
              `${x * 100}%`,
            );
            event.currentTarget.style.setProperty(
              "--tag-glint-y",
              `${y * 100}%`,
            );
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--tag-rotate-x", "0deg");
            event.currentTarget.style.setProperty("--tag-rotate-y", "0deg");
            event.currentTarget.style.setProperty("--tag-glint-x", "50%");
            event.currentTarget.style.setProperty("--tag-glint-y", "50%");
          }}
        >
          <LanguageIcon language={repository.language} />
          <span>{repository.language || "Other"}</span>
        </span>
        {repository.stargazers_count > 0
          ? ` · ★ ${repository.stargazers_count}`
          : ""}
      </small>
    </a>
  );
}

export default function GitHubProjects() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const gridRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const loadRepositories = async () => {
      try {
        const repositories: Repository[] = [];
        let page = 1;

        while (true) {
          const response = await fetch(
            `https://api.github.com/users/voiduhh/repos?per_page=100&page=${page}&sort=updated`,
          );
          if (!response.ok) throw new Error("Unable to load GitHub repositories.");

          const pageRepositories = (await response.json()) as Repository[];
          repositories.push(...pageRepositories.filter((repo) => !repo.fork));
          if (pageRepositories.length < 100) break;
          page += 1;
        }

        setRepositories(repositories);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    };

    loadRepositories();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || status !== "ready") return;

    const updateScrollState = () => {
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      setAtStart(grid.scrollLeft <= 1);
      setAtEnd(maxScroll <= 1 || grid.scrollLeft >= maxScroll - 1);

      const bounds = grid.getBoundingClientRect();
      const cards = grid.querySelectorAll<HTMLElement>(".repo-card");
      cards.forEach((card) => {
        const cardBounds = card.getBoundingClientRect();
        const visibleWidth = Math.max(
          0,
          Math.min(cardBounds.right, bounds.right) -
            Math.max(cardBounds.left, bounds.left),
        );
        const visibleRatio = Math.min(1, visibleWidth / cardBounds.width);
        card.style.opacity = `${0.35 + 0.65 * visibleRatio}`;
      });
    };

    const frame = requestAnimationFrame(updateScrollState);
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(grid);
    grid.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      grid.removeEventListener("scroll", updateScrollState);
    };
  }, [repositories, status]);

  const moveCarousel = (direction: -1 | 1) => {
    const grid = gridRef.current;
    const card = grid?.querySelector<HTMLElement>(".repo-card");
    if (!grid || !card) return;

    const gap = 18;
    grid.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="github-projects">
      {status === "loading" ? (
        <p className="github-status">Loading repositories...</p>
      ) : null}
      {status === "error" ? (
        <p className="github-status">Repositories are unavailable right now.</p>
      ) : null}

      {status === "ready" ? (
        <div className="repo-carousel">
          <div className="repo-scroll-viewport">
            <div ref={gridRef} className="repo-grid">
              {repositories.map((repository) => (
                <RepositoryCard key={repository.id} repository={repository} />
              ))}
            </div>
          </div>
          <div className="repo-controls" aria-label="Repository carousel controls">
            <button
              type="button"
              onClick={() => moveCarousel(-1)}
              disabled={atStart}
              aria-label="Scroll repositories left"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => moveCarousel(1)}
              disabled={atEnd}
              aria-label="Scroll repositories right"
            >
              &rarr;
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
