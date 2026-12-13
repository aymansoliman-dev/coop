"use client";

import { useEffect } from "react";

export function MobileAppClass() {
  useEffect(() => {
    if (navigator.userAgent.includes("CoopMobile")) {
      document.documentElement.classList.add("coop-mobile");
    }
  }, []);

  return null;
}
