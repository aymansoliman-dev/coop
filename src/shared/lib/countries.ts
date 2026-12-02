import { getData } from "country-list";

export type Country = { code: string; name: string };

const UK_NATIONS: Country[] = [
  { code: "gb-eng", name: "England" },
  { code: "gb-sct", name: "Scotland" },
  { code: "gb-wls", name: "Wales" },
  { code: "gb-nir", name: "Northern Ireland" },
];

export const COUNTRIES: Country[] = [...getData(), ...UK_NATIONS].sort((a, b) =>
  a.name.localeCompare(b.name),
);

// Best match for what's typed: exact name, then starts-with, then contains
export function findMatch(countries: Country[], query: string): Country | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  return (
    countries.find((c) => c.name.toLowerCase() === q) ??
    countries.find((c) => c.name.toLowerCase().startsWith(q)) ??
    countries.find((c) => c.name.toLowerCase().includes(q)) ??
    null
  );
}

export function findExact(name: string): Country | null {
  const q = name.trim().toLowerCase();
  return COUNTRIES.find((c) => c.name.toLowerCase() === q) ?? null;
}
