import { countries, places, tooClose, type Country, type Locale } from "@/content/places";

export function PlaceOptions({ locale, placeholder, from }: { locale: Locale; placeholder: string; from?: string }) {
  // With `from` set, places in the same city are greyed out: we do not run local trips.
  return (
    <>
      <option value="">{placeholder}</option>
      {(Object.keys(countries) as Country[]).map((c) => (
        <optgroup key={c} label={countries[c][locale]}>
          {places.filter((p) => p.country === c).map((p) => <option key={p.id} value={p.id} disabled={tooClose(from, p.id)}>{p[locale]}</option>)}
        </optgroup>
      ))}
    </>
  );
}
