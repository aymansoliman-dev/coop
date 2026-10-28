"use client";

import { useEffect } from "react";

export function ConsoleLogo() {
  useEffect(() => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect x="100" y="0" width="200" height="200" fill="#096cff"/>
        <path d="M0 100h200v200H100V200H0Z" fill="#00dbf3"/>
        <rect x="100" y="100" width="100" height="100" fill="#041943"/>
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
