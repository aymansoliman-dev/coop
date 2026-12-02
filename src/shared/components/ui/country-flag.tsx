"use client";

import { useMemo } from "react";
import "flag-icons/css/flag-icons.min.css";
import { COUNTRIES, findExact, findMatch } from "@/shared/lib/countries";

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

export function CountryPreview({
  name,
  exact = false,
  showName = false,
  fallback = null,
  className = "",
}: {
  name: string | null | undefined;
  /** true: only an exact name matches (for stored values). false: fuzzy (for typing). */
  exact?: boolean;
  showName?: boolean;
  fallback?: React.ReactNode;
  className?: string;
}) {
  const match = useMemo(() => {
    if (!name) return null;
    return exact ? findExact(name) : findMatch(COUNTRIES, name);
  }, [name, exact]);

  if (!match) return <>{fallback}</>;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <CountryFlag code={match.code} />
      {showName && <span>{match.name}</span>}
    </span>
  );
}
