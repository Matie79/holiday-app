// Zet "YYYY-MM-DD" om naar een lokale Date (middag) zodat timezone problemen weg zijn.
export function parseYMD(ymd) {
  const [y, m, d] = String(ymd).split("-").map(Number);
  // Middag (12:00) voorkomt dat "midnight UTC" naar vorige dag schuift
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}
