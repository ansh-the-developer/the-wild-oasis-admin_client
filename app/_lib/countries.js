export const fallbackCountries = [
  { name: "Portugal", flag: "https://flagcdn.com/pt.svg" },
  { name: "Spain", flag: "https://flagcdn.com/es.svg" },
  { name: "France", flag: "https://flagcdn.com/fr.svg" },
  { name: "Germany", flag: "https://flagcdn.com/de.svg" },
  { name: "Italy", flag: "https://flagcdn.com/it.svg" },
  { name: "United Kingdom", flag: "https://flagcdn.com/gb.svg" },
  { name: "Ireland", flag: "https://flagcdn.com/ie.svg" },
  { name: "Netherlands", flag: "https://flagcdn.com/nl.svg" },
  { name: "Belgium", flag: "https://flagcdn.com/be.svg" },
  { name: "Switzerland", flag: "https://flagcdn.com/ch.svg" },
  { name: "United States", flag: "https://flagcdn.com/us.svg" },
  { name: "Canada", flag: "https://flagcdn.com/ca.svg" },
  { name: "Brazil", flag: "https://flagcdn.com/br.svg" },
  { name: "Argentina", flag: "https://flagcdn.com/ar.svg" },
  { name: "Mexico", flag: "https://flagcdn.com/mx.svg" },
  { name: "Japan", flag: "https://flagcdn.com/jp.svg" },
  { name: "South Korea", flag: "https://flagcdn.com/kr.svg" },
  { name: "Australia", flag: "https://flagcdn.com/au.svg" },
  { name: "New Zealand", flag: "https://flagcdn.com/nz.svg" },
  { name: "South Africa", flag: "https://flagcdn.com/za.svg" },
];

export function normalizeCountries(countries) {
  if (!Array.isArray(countries)) return [];

  return countries
    .filter(Boolean)
    .map((country) => ({
      name:
        typeof country.name === "string"
          ? country.name
          : country.name?.common || country.name?.official,
      flag:
        country.flags?.svg ||
        country.flags?.png ||
        (typeof country.flag === "string" && country.flag.startsWith("http")
          ? country.flag
          : ""),
    }))
    .filter((country) => country.name && country.flag);
}

export function getCountryValue(country) {
  return `${country.name}%${country.flag}`;
}

export function getCountryFlagByName(countryName) {
  const normalizedCountryName = countryName?.trim().toLowerCase();
  return (
    fallbackCountries.find(
      (country) => country.name.toLowerCase() === normalizedCountryName
    )?.flag || ""
  );
}

export function isImageUrl(value) {
  return typeof value === "string" && /^(https?:)?\/\//.test(value);
}

