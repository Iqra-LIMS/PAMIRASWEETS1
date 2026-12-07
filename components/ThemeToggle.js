"use client";
import { useEffect, useState } from "react";

// Light / dark switch. The theme is set on <html data-theme="..."> (before the page paints, see app/layout.js).
export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setDark(root.dataset.theme === "dark");
    // follow the device setting until the visitor makes their own choice
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (e) => {
      try { if (localStorage.getItem("pamira-theme")) return; } catch {}
      root.dataset.theme = e.matches ? "dark" : "light";
      setDark(e.matches);
    };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const flip = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("pamira-theme", next); } catch {}
    setDark(next === "dark");
  };

  return (
    <button type="button" className={`theme-toggle ${className}`} onClick={flip} aria-pressed={dark} aria-label="Dark theme" title="Switch between light and dark theme">
      <svg className="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
      <svg className="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}
