import { useState } from "react";
import { AUTH_COPY } from "../constants";
import { Icon } from "./Icon";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
  );
  const isDark = theme === "dark";

  function toggleTheme() {
    const nextTheme: Theme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nextTheme === "dark" ? "#0a0e1e" : "#ffffff");
    try {
      localStorage.setItem("tripflow-theme", nextTheme);
    } catch {
      // Theme still changes for this page when browser storage is unavailable.
    }
    setTheme(nextTheme);
  }

  return (
    <button
      aria-label={isDark ? AUTH_COPY.switchToLight : AUTH_COPY.switchToDark}
      aria-pressed={isDark}
      className="icon-btn theme-toggle wandrly-auth__theme-toggle"
      onClick={toggleTheme}
      type="button"
    >
      <Icon className="i-moon" name="moon" />
      <Icon className="i-sun" name="sun" />
    </button>
  );
}
