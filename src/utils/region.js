// Simpele NL-regio indeling op basis van latitude.
// (Globaal: Noord = hoger, Zuid = lager, anders Midden)
export function coordsToRegion(latitude) {
  if (latitude >= 52.6) return "Noord";
  if (latitude <= 51.7) return "Zuid";
  return "Midden";
}
