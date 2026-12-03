import { useHotkey } from "@tanstack/react-hotkeys";
import { useTheme as useNextTheme } from "next-themes";

type Theme = "light" | "dark" | "system";

export function useTheme() {
  const { theme, setTheme } = useNextTheme();

  const setThemeAndStore = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  useHotkey(
    "D",
    () => {
      const isDark = document.documentElement.classList.contains("dark");
      setThemeAndStore(isDark ? "light" : "dark");
    },
    {
      ignoreInputs: true,
      conflictBehavior: "allow",
    },
  );

  const selectedTheme: Theme = theme === "light" || theme === "dark" ? theme : "system";
  return [selectedTheme, setThemeAndStore] as const;
}
