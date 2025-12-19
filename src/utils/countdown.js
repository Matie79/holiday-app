import { parseYMD } from "./date";

export function getNextVacationFromData(data, region) {
  const now = new Date();

  const years = Object.keys(data)
    .map((x) => Number(x))
    .sort((a, b) => a - b);

  for (const year of years) {
    const list = data[String(year)]?.[region] || [];
    for (const v of list) {
      const startDate = parseYMD(v.start);
      if (startDate > now) {
        return v;
      }
    }
  }
  return null;
}

export function getTimeLeft(ymdDate) {
  const target = parseYMD(ymdDate);
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}
