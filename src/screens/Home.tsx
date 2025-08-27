import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useWalletStore } from '../state/wallet';
import { useNavigation } from '@react-navigation/native';

const Home = () => {
  const bal = useWalletStore((s) => s.balanceCents);
  const nav = useNavigation<any>();
  const amount = (bal / 100).toFixed(2);
  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 40, fontWeight: '800', marginVertical: 12 }}>Balance</Text>
      <Text style={{ fontSize: 48, fontVariant: ['tabular-nums'], marginBottom: 24 }}>{amount}</Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Pressable onPress={() => nav.navigate('Send')} style={{ flex: 1, backgroundColor: '#16a34a', padding: 16, borderRadius: 16 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Send</Text>
        </Pressable>
        <Pressable onPress={() => nav.navigate('Receive')} style={{ flex: 1, backgroundColor: '#2563eb', padding: 16, borderRadius: 16 }}>
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Receive</Text>
        </Pressable>
      </View>
      <Pressable onPress={() => nav.navigate('History')} style={{ marginTop: 16, padding: 12 }}>
        <Text>History</Text>
      </Pressable>
      <Pressable onPress={() => nav.navigate('Settings')} style={{ marginTop: 8, padding: 12 }}>
        <Text>Settings</Text>
      </Pressable>
    </View>
  );
};

export default Home;
