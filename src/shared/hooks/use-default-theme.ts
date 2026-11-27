"use client";

import { useEffect } from "react";
import { BASE_THEME } from "@/shared/lib/theme";

export function useDefaultTheme() {
  useEffect(() => {
    document.documentElement.style.setProperty("--theme", BASE_THEME);
  }, []);
}
