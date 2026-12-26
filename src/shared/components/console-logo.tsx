"use client";

import { useEffect } from "react";

export function ConsoleLogo() {
  useEffect(() => {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" shape-rendering="geometricPrecision">
      <rect x="100" width="200" height="200" fill="#6842ee"/>
      <path d="M0 100h200v200H100V200H0V100Z" fill="#b2a1ff"/>
      <rect x="100" y="100" width="100" height="100" fill="#b2a1ff"/>
    </svg>  
    `;

    const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;

    const img = new Image(150, 150);
    img.src = url;

    img.onload = () => {
      console.log(
        "%c ",
        `
        font-size: 150px;
        padding: 0 150px 150px 0;
        background: url("${url}") no-repeat left top;
        background-size: 150px 150px;
      `,
      );
    };

    img.onerror = () => console.error("Failed to render Co-op icon");
  }, []);

  return null;
}
