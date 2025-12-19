import { useEffect, useState } from 'react';
import { View, Text, Button, Switch } from 'react-native';
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from '../storage/settings';
import { normalizeRegion } from "../utils/normalize";

export default function SettingsScreen() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [status, setStatus] = useState('');

  useEffect(() => {
    (async () => {
      const s = await loadSettings();
      setSettings(s);
    })();
  }, []);

  async function onSave() {
    const fixed = { ...settings, region: normalizeRegion(settings.region) };
    setSettings(fixed);
    await saveSettings(fixed);

    setStatus("Opgeslagen ✅");
    setTimeout(() => setStatus(""), 1500);
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: '600' }}>Settings</Text>

      <Text>Persoon (later dropdown)</Text>
      <Button title={`Person: ${settings.person}`} onPress={() => {
        // voorlopig simpel togglen, later picker
        setSettings(s => ({ ...s, person: s.person === 'Sam' ? 'Alex' : 'Sam' }));
      }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text>Gebruik GPS</Text>
        <Switch
          value={settings.useGps}
          onValueChange={(v) => setSettings(s => ({ ...s, useGps: v }))}
        />
      </View>

      <Button
        title={`Regio: ${settings.region}`}
        onPress={() => {
          const order = ['Noord', 'Midden', 'Zuid'];
          const idx = order.indexOf(settings.region);
          setSettings(s => ({ ...s, region: order[(idx + 1) % order.length] }));
        }}
        disabled={settings.useGps}
      />

      <Button title="Opslaan" onPress={onSave} />
      {status ? <Text>{status}</Text> : null}
    </View>
  );
}

