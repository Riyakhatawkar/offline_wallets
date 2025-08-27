import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { parseSmsPayload } from '../sms';

const Debug = () => {
  const [raw, setRaw] = useState('');
  const [out, setOut] = useState('');
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Debug</Text>
      <TextInput placeholder="Paste raw payload" value={raw} onChangeText={setRaw} multiline style={{ borderWidth: 1, minHeight: 120, borderRadius: 8, padding: 12, marginTop: 12 }} />
      <Pressable onPress={() => { try { const p = parseSmsPayload(raw); setOut(JSON.stringify(p, null, 2)); } catch (e: any) { setOut(String(e)); } }} style={{ backgroundColor: '#0ea5e9', padding: 12, borderRadius: 8, marginTop: 12 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Parse</Text>
      </Pressable>
      <Text style={{ marginTop: 12, fontFamily: 'monospace' }}>{out}</Text>
    </View>
  );
};

export default Debug;
