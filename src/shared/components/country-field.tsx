"use client";

import { useEffect, useMemo } from "react";
import { useController, useFormContext } from "react-hook-form";
import { getData } from "country-list";
import "flag-icons/css/flag-icons.min.css";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/shared/components/ui/combobox";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { useState } from "react";

type Country = { code: string; name: string };

/* -------------------------------------------------------------------------- */
/* Flag                                                                       */
/* -------------------------------------------------------------------------- */

// Tailwind classes go on the wrapper. The flag-icons CSS is unlayered and
// would override them on the .fi element, so that one is sized inline.
function CountryFlag({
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

/* -------------------------------------------------------------------------- */
/* Default country detection                                                  */
/* -------------------------------------------------------------------------- */

// Only an explicit region counts ("en-EG" -> EG). A bare "en" says nothing.
function countryFromLocale(): string | null {
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const lang of languages) {
    try {
      const region = new Intl.Locale(lang).region;
      if (region) return region.toUpperCase();
    } catch {
      // malformed locale tag: try the next one
    }
  }
  return null;
}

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

async function countryFromGeolocation(): Promise<string | null> {
  const { coords } = await getPosition();
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`,
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { countryCode?: string };
  return data.countryCode?.toUpperCase() ?? null;
}

async function detectCountry(validCodes: Set<string>): Promise<string | null> {
  try {
    const code = await countryFromGeolocation();
    if (code && validCodes.has(code)) return code;
  } catch {
    // permission denied, timeout, offline, insecure context...
  }

  const fromLocale = countryFromLocale();
  return fromLocale && validCodes.has(fromLocale) ? fromLocale : null;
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

export function CountryField() {
  const { control, getValues, setValue } = useFormContext<{
    country: string | null;
  }>();
  const { field } = useController({ name: "country", control });

  const countries = useMemo<Country[]>(
    () => [...getData()].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );

  const selected = countries.find((c) => c.code === field.value) ?? null;

  // null = the user hasn't typed yet, so the input shows the selected country
  const [typed, setTyped] = useState<string | null>(null);

  const previewed = typed === null ? selected : findMatch(countries, typed);

  // Pre-fill once, and only if the user hasn't chosen anything by then
  useEffect(() => {
    if (getValues("country")) return;

    let cancelled = false;
    detectCountry(new Set(countries.map((c) => c.code))).then((code) => {
      if (cancelled || !code || getValues("country")) return;
      setValue("country", code, { shouldDirty: false });
    });

    return () => {
      cancelled = true;
    };
  }, [countries, getValues, setValue]);

  return (
    <Field className="flex-row gap-0 border-b">
      <FieldLabel
        htmlFor="country"
        className="h-10 w-18! shrink-0 border-r px-2 text-muted-foreground"
      >
        Country
      </FieldLabel>

      <Combobox
        autoHighlight
        items={countries}
        value={selected}
        onValueChange={(c: Country | null) => field.onChange(c?.code ?? null)}
        onInputValueChange={(value: string) => setTyped(value)}
        itemToStringLabel={(c: Country) => c.name}
        itemToStringValue={(c: Country) => c.code}
        isItemEqualToValue={(a: Country, b: Country) => a.code === b.code}
      >
        <div className="relative h-10 flex-1">
          {previewed && (
            <CountryFlag
              code={previewed.code}
              className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2"
            />
          )}
          <ComboboxInput
            id="country"
            placeholder="Choose your country"
            className={`h-full border-none ${previewed ? "pl-11 *:data-[slot=input-group-control]:px-0" : ""}`}
            onBlur={field.onBlur}
          />
        </div>
        <ComboboxContent className="max-h-60 overflow-y-auto">
          <ComboboxEmpty>No countries found</ComboboxEmpty>
          <ComboboxList>
            {(c: Country) => (
              <ComboboxItem
                key={c.code}
                value={c}
                className="h-9 cursor-pointer"
              >
                <CountryFlag code={c.code} />
                {c.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
