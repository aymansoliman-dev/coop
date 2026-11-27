"use client";

export function CountryFlag({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 ${className}`}>
      <span
        className={`fi fi-${code.toLowerCase()}`}
        style={{ display: "block", width: 20, height: 15, lineHeight: 1 }}
      />
    </span>
  );
}

import { getData } from "country-list";
import "flag-icons/css/flag-icons.min.css";

type Country = { code: string; name: string };

/* -------------------------------------------------------------------------- */
/* Flag                                                                       */
/* -------------------------------------------------------------------------- */

// Tailwind classes go on the wrapper. The flag-icons CSS is unlayered and
// would override them on the .fi element, so that one is sized inline.

/* -------------------------------------------------------------------------- */
/* Default country detection                                                  */
/* -------------------------------------------------------------------------- */


function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("Geolocation not supported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 8000,
      maximumAge: 24 * 60 * 60 * 1000,
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Field                                                                      */
/* -------------------------------------------------------------------------- */

// Best match for what's typed: exact name, then starts-with, then contains
function findMatch(countries: Country[], query: string): Country | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  return (
    countries.find((c) => c.name.toLowerCase() === q) ??
    countries.find((c) => c.name.toLowerCase().startsWith(q)) ??
    countries.find((c) => c.name.toLowerCase().includes(q)) ??
    null
  );
}



// TODO: Make a Complete component that takes the country code/name and preview it
