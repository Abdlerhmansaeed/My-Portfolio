/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const current = useMemo(() => {
    const value = theme === "system" ? resolvedTheme : theme;
    return value ?? "light";
  }, [resolvedTheme, theme]);

  const isDark = current === "dark";

  useEffect(() => {
    // Defer icon rendering until after mount to avoid hydration mismatch
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/80 text-black shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:border-white/40 dark:bg-neutral-900/70 dark:text-white"
    >
      {!mounted ? <div className="h-5 w-5" /> : isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
