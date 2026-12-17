"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Repository = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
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

export default function GitHubProjects() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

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

  return (
    <div className="github-projects">
      {status === "loading" ? (
        <p className="github-status">Loading repositories...</p>
      ) : null}
      {status === "error" ? (
        <p className="github-status">Repositories are unavailable right now.</p>
      ) : null}

      {status === "ready" ? (
        <div className="repo-grid">
          {repositories.map((repository) => (
            <a
              key={repository.id}
              className="repo-card"
              href={repository.html_url}
              target="_blank"
              rel="noreferrer"
            >
              <strong>{repository.name}</strong>
              {repository.description ? (
                <span>{repository.description}</span>
              ) : (
                <span>No description.</span>
              )}
              <small className="repo-meta">
                <span className="repo-language">
                  <LanguageIcon language={repository.language} />
                  <span>{repository.language || "Other"}</span>
                </span>
                {repository.stargazers_count > 0
                  ? ` · ★ ${repository.stargazers_count}`
                  : ""}
              </small>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
