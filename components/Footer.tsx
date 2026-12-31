"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      setCurrentYear(new Date().getFullYear()),
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="pixel-footer">
      <p>© {currentYear} Jacob Pikul</p>
      <p className="pixel-footer-credit">
        Background imagery:{" "}
        <a
          href="https://www.lakeohara.com/lodge-dine"
          target="_blank"
          rel="noreferrer"
        >
          Lake O&apos;Hara Lodge
        </a>
      </p>
      <div className="pixel-footer-links">
        <a href="https://github.com/voiduhh" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="mailto:mail@voiduh.dev">Email</a>
      </div>
    </footer>
  );
}
