"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import PixelJourney from "./PixelJourney";
import PixelCard from "./PixelCard";
import GitHubProjects from "./GitHubProjects";

export default function JourneyPage() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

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
            eyebrow="Present"
            title="Currently exploring"
            description="Full-stack development, UI systems, and creative web experiences."
            tags={["Front-end", "UI systems", "Creative web"]}
            className="example-card"
          />
          <PixelCard
            eyebrow="Skills"
            title="Languages & tools"
            description="A few technologies I've worked with."
            tags={[
              {
                label: "Unity",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg",
                iconAlt: "Unity",
              },
              {
                label: "JavaScript",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
                iconAlt: "JavaScript",
              },
              {
                label: "HTML",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
                iconAlt: "HTML",
              },
              {
                label: "CSS",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
                iconAlt: "CSS",
              },
              {
                label: "Appian",
                iconSrc:
                  "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/appian.svg",
                iconAlt: "Appian",
              },
              {
                label: "TypeScript",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
                iconAlt: "TypeScript",
              },
              {
                label: "C#",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
                iconAlt: "C sharp",
              },
              {
                label: "Python",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
                iconAlt: "Python",
              },
              {
                label: "Oracle SQL",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg",
                iconAlt: "Oracle SQL",
              },
              {
                label: "Java",
                iconSrc:
                  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
                iconAlt: "Java",
              },
            ]}
            className="example-card skills-card"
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
            <a className="contact-link" href="mailto:jpik98@yahoo.com">
              jpik98@yahoo.com
            </a>
          }
          className="personal-card"
        />
      </section>
      <footer className="pixel-footer">
        <p>© {currentYear} Jacob Pikul</p>
        <p className="pixel-footer-credit">
          Background imagery:{" "}
          <a
            href="https://www.lakeohara.com/lodge-dine"
            target="_blank"
            rel="noreferrer"
          >
            Lake O'Hara Lodge
          </a>
        </p>
        <div className="pixel-footer-links">
          <a href="https://github.com/voiduhh" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:jpik98@yahoo.com">Email</a>
        </div>
      </footer>
    </main>
  );
}
