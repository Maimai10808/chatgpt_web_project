"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type ThemeChangerProps = {
  collapsed?: boolean;
};

export default function ThemeChanger({ collapsed = false }: ThemeChangerProps) {
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`transition-colors hover:bg-hover cursor-pointer rounded-full ${
        collapsed
          ? "w-12 h-12 flex items-center justify-center"
          : "px-4 py-3 flex items-center gap-2"
      }`}
    >
      {isDark ? (
        <Sun className="w-6 h-6 shrink-0" />
      ) : (
        <Moon className="w-6 h-6 shrink-0" />
      )}

      {!collapsed && (
        <span className="text-base">{isDark ? "Light Mode" : "Dark Mode"}</span>
      )}
    </button>
  );
}
