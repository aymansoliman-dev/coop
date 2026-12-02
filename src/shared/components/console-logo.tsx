"use client";

import { useEffect } from "react";

export function ConsoleLogo() {
  useEffect(() => {
    const svg = `
      <svg id="erDiMpIqTm51" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 300 300" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" project-id="a5da8c20c26141f092706317e39733c4" export-id="1e53ffbd586a45b8a5d5975d9e511803" cached="false"><rect width="200" height="200" rx="0" ry="0" transform="translate(100 0)" fill="#096cff"/>
        <path d="M0,100h200v200h-100v-100h-100v-100Z" fill="#00dbf3"/>
        <rect width="100" height="100" rx="0" ry="0" transform="translate(100 100)" fill="#00dbf3" stroke-width="0"/>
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
