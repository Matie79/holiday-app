export function normalizeRegion(region) {
  const r = String(region || "").trim().toLowerCase();

  if (r === "noord") return "Noord";
  if (r === "midden") return "Midden";
  if (r === "zuid") return "Zuid";

  // fallback
  return "Midden";
}
