"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    const frame = window.requestAnimationFrame(() => setTheme("light"));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="pixel-navbar"
    >
      <div className="pixel-navbar-inner">
        <Link
          href="/"
          className="pixel-brand"
        >
          <span>JP</span>
        </Link>

        <ul className="pixel-nav-list">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="pixel-nav-link"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
