import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSettingsStore } from '../state/settings';

const Settings = () => {
  const auto = useSettingsStore((s) => s.autoLockMs);
  const setAuto = useSettingsStore((s) => s.setAutoLockMs);
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Settings</Text>
      <Text style={{ marginTop: 12 }}>Auto-lock: {auto / 1000}s</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
        <Pressable onPress={() => setAuto(15000)} style={{ padding: 10, backgroundColor: '#e5e7eb', borderRadius: 8 }}><Text>15s</Text></Pressable>
        <Pressable onPress={() => setAuto(30000)} style={{ padding: 10, backgroundColor: '#e5e7eb', borderRadius: 8 }}><Text>30s</Text></Pressable>
        <Pressable onPress={() => setAuto(60000)} style={{ padding: 10, backgroundColor: '#e5e7eb', borderRadius: 8 }}><Text>60s</Text></Pressable>
      </View>
    </View>
  );
};

export default Settings;
