"use client";

import { useEffect, useState } from "react";
import {
  fallbackCountries,
  getCountryValue,
  normalizeCountries,
} from "@/app/_lib/countries";

function SelectCountry({ defaultCountry, name, id, className, onChange }) {
  const [countries, setCountries] = useState(fallbackCountries);
  const [selectedValue, setSelectedValue] = useState("");

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags"
        );
        if (!res.ok) throw new Error("Failed to load countries");

        const data = await res.json();
        const normalized = normalizeCountries(data);
        if (mounted && normalized.length) setCountries(normalized);
      } catch (e) {
        // Keep fallback countries.
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const normalizedDefault = defaultCountry?.trim().toLowerCase();
    const selectedCountry = countries.find(
      (country) => country.name?.toLowerCase() === normalizedDefault
    );

    setSelectedValue(selectedCountry ? getCountryValue(selectedCountry) : "");
  }, [countries, defaultCountry]);

  function handleChange(event) {
    setSelectedValue(event.target.value);
    onChange?.(event);
  }

  return (
    <select
      name={name}
      id={id}
      value={selectedValue}
      className={className}
      aria-label="Country"
      onChange={handleChange}
    >
      <option value="">Select country...</option>
      {countries.map((country) => (
        <option key={country.name} value={getCountryValue(country)}>
          {country.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
