import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";

import { COLORS } from "../theme/colors";
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from "../storage/settings";
import { coordsToRegion } from "../utils/region";
import { SCHOOL_VACATIONS } from "../data/schoolVacations";

export default function OverviewScreen() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [gpsLoading, setGpsLoading] = useState(false);

  useEffect(() => {
    async function load() {
      const s = await loadSettings();
      setSettings(s);
    }
    load();
  }, []);

  // Maak een nette lijst van vakanties voor de gekozen regio (2025-2027)
  const vacationsForRegion = useMemo(() => {
    const region = settings.region;
    if (!region) return [];

    const years = Object.keys(SCHOOL_VACATIONS).sort();
    const all = [];

    for (const y of years) {
      const list = SCHOOL_VACATIONS[y]?.[region] || [];
      for (const v of list) {
        all.push({ year: y, ...v });
      }
    }
    return all;
  }, [settings.region]);

  async function setRegion(region) {
    const next = { ...settings, region, useGps: false };
    setSettings(next);
    await saveSettings(next);
  }

  async function useGpsToSetRegion() {
    try {
      setGpsLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Geen toegang", "Locatie toestemming is nodig.");
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const region = coordsToRegion(pos.coords.latitude);

      const next = { ...settings, region, useGps: true };
      setSettings(next);
      await saveSettings(next);

      Alert.alert("Regio ingesteld", `GPS koos regio ${region}`);
    } catch {
      Alert.alert("Fout", "GPS ophalen mislukt");
    } finally {
      setGpsLoading(false);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={styles.container}>
        <Text style={styles.regionText}>
          {settings.region ? `Regio ${settings.region}` : "Regio kiezen"}
        </Text>

        <Text style={styles.title}>Welkom</Text>

        <Text style={styles.subtitle}>
          Kies je regio om je{"\n"}
          vakantiedagen te{"\n"}
          bekijken
        </Text>

        <Pressable style={styles.gpsButton} onPress={useGpsToSetRegion} disabled={gpsLoading}>
          {gpsLoading ? <ActivityIndicator /> : <Text style={styles.gpsText}>Gebruik GPS →</Text>}
        </Pressable>

        <View style={styles.row}>
          <Pressable style={styles.button} onPress={() => setRegion("Noord")}>
            <Text style={styles.buttonText}>Regio{"\n"}Noord</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={() => setRegion("Midden")}>
            <Text style={styles.buttonText}>Regio{"\n"}Midden</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={() => setRegion("Zuid")}>
            <Text style={styles.buttonText}>Regio{"\n"}Zuid</Text>
          </Pressable>
        </View>

        <View style={styles.mapWrap}>
          <Image
            source={require("../../assets/kaart.png")}
            style={styles.map}
            resizeMode="contain"
          />
        </View>

        {/* ✅ Vakantie info direct op overzicht */}
        <View style={styles.listCard}>
          <Text style={styles.listTitle}>
            {settings.region ? `Schoolvakanties (${settings.region})` : "Kies eerst een regio"}
          </Text>

          {settings.region ? (
            vacationsForRegion.map((v, i) => (
              <View key={`${v.year}-${v.name}-${i}`} style={styles.listRow}>
                <Text style={styles.listName}>{v.name} {v.year}</Text>
                <Text style={styles.listDate}>{v.start} t/m {v.end}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.listHint}>Kies Noord/Midden/Zuid om de vakanties te zien.</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 30,
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  regionText: {
    position: "absolute",
    top: 10,
    right: 16,
    fontWeight: "700",
    color: "#000",
  },
  title: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: "700",
    marginTop: 20,
  },
  subtitle: {
    color: COLORS.white,
    textAlign: "center",
    marginTop: 12,
    lineHeight: 20,
  },
  gpsButton: {
    backgroundColor: COLORS.header,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 18,
  },
  gpsText: {
    fontWeight: "700",
    color: COLORS.buttonText,
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  button: {
    backgroundColor: COLORS.header,
    borderRadius: 14,
    padding: 14,
    minWidth: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontWeight: "600",
    fontSize: 12,
    textAlign: "center",
    color: COLORS.buttonText,
  },
  mapWrap: {
    marginTop: 20,
    width: "75%",
    aspectRatio: 1,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 6,
  },
  map: { width: "100%", height: "100%" },

  listCard: {
    marginTop: 18,
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 12,
  },
  listTitle: {
    fontWeight: "800",
    marginBottom: 8,
  },
  listRow: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  listName: {
    fontWeight: "700",
  },
  listDate: {
    opacity: 0.85,
  },
  listHint: {
    opacity: 0.8,
  },
});
