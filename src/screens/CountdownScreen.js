import { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { loadSettings, DEFAULT_SETTINGS } from "../storage/settings";
import { SCHOOL_VACATIONS } from "../data/schoolVacations";
import { getNextVacationFromData, getTimeLeft } from "../utils/countdown";
import { COLORS } from "../theme/colors";
import { normalizeRegion } from "../utils/normalize";

export default function CountdownScreen() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [vacation, setVacation] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);

  // ✅ elke keer dat je naar countdown tab gaat: opnieuw laden
  useFocusEffect(
    useCallback(() => {
      let alive = true;

      async function load() {
        const s = await loadSettings();
        if (!alive) return;

        const region = normalizeRegion(s.region);
        setSettings({ ...s, region });

        const next = getNextVacationFromData(SCHOOL_VACATIONS, region);
        setVacation(next);
      }

      load();
      return () => {
        alive = false;
      };
    }, [])
  );

  useEffect(() => {
    if (!vacation) {
      setTimeLeft(null);
      return;
    }

    // meteen setten
    setTimeLeft(getTimeLeft(vacation.start));

    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(vacation.start));
    }, 1000);

    return () => clearInterval(timer);
  }, [vacation]);

  const nowText = new Date().toString();

  if (!vacation || !timeLeft) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Geen komende vakantie gevonden</Text>

        {/* ✅ DEBUG: laat zien wat jouw app denkt */}
        <Text style={styles.debug}>Nu: {nowText}</Text>
        <Text style={styles.debug}>Regio: {settings.region}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{vacation.name}</Text>

      <Text style={styles.big}>{timeLeft.days} dagen</Text>
      <Text style={styles.small}>
        {timeLeft.hours}u {timeLeft.minutes}m {timeLeft.seconds}s
      </Text>

      <Text style={styles.info}>Start: {vacation.start}</Text>
      <Text style={styles.info}>Eind: {vacation.end}</Text>

      <Text style={styles.region}>Regio {settings.region}</Text>
      <Text style={styles.debug}>Nu: {nowText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  big: { color: "#fff", fontSize: 48, fontWeight: "700" },
  small: { color: "#fff", fontSize: 18, marginTop: 8 },
  info: { color: "#fff", marginTop: 10, opacity: 0.9 },
  region: { color: "#fff", marginTop: 30, opacity: 0.8 },
  text: { color: "#fff", fontSize: 16, fontWeight: "700" },
  debug: { color: "#fff", marginTop: 8, opacity: 0.7, textAlign: "center" },
});
