"use client";

import Image from "next/image";
import PixelJourney from "./PixelJourney";
import PixelCard from "./PixelCard";
import GitHubProjects from "./GitHubProjects";

export default function JourneyPage() {
  return (
    <main className="journey-page">
      <PixelJourney />
      <section
        id="about"
        className="journey-stop summit-stop"
        aria-label="About me"
      >
        <div className="about-stack">
          <PixelCard
            eyebrow="About me"
            title="Hello, I'm Jacob."
            titleTag="h1"
            description="Designer and developer building thoughtful digital experiences."
            className="personal-card"
          />
          <PixelCard
            eyebrow="Example"
            title="Currently exploring"
            description="Creative front-end development, accessible interfaces, and small interactive worlds."
            tags={["Front-end", "UI systems", "Creative web"]}
            className="example-card"
          />
        </div>
      </section>
      <section
        id="projects"
        className="journey-stop trail-stop"
        aria-label="Projects"
      >
        <div className="projects-stack">
          <PixelCard
            eyebrow="Projects"
            title="Selected work."
            description={
              <>
                Explore my public repositories on{" "}
                <a
                  className="github-inline-link"
                  href="https://github.com/voiduhh"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Image
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
                    alt=""
                    width="16"
                    height="16"
                    unoptimized
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </a>
                .
              </>
            }
            className="personal-card"
          />
          <GitHubProjects />
        </div>
      </section>
      <section
        id="contact"
        className="journey-stop campground-stop"
        aria-label="Contact me"
      >
        <PixelCard
          eyebrow="Contact me"
          title="Let's talk."
          description={
            <a className="contact-link" href="mailto:hello@example.com">
              hello@example.com
            </a>
          }
          className="personal-card"
        />
      </section>
    </main>
  );
}
