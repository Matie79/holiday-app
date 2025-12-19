import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'deltion_settings_v1';

export const DEFAULT_SETTINGS = {
  person: 'Sam',
  region: 'Midden',   // Noord | Midden | Zuid
  useGps: false,
};

export async function loadSettings() {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEY, JSON.stringify(settings));
}
