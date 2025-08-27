import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAuthStore } from '../state/auth';
import { useNavigation } from '@react-navigation/native';

const PinGate: React.FC<React.PropsWithChildren> = ({ children }) => {
  const locked = useAuthStore((s) => s.locked);
  const nav = useNavigation<any>();
  if (!locked) return <>{children}</>;
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 18, marginBottom: 12 }}>Locked</Text>
      <Pressable onPress={() => nav.navigate('Pin' as never)} style={{ backgroundColor: '#111827', padding: 12, borderRadius: 8 }}>
        <Text style={{ color: 'white' }}>Enter PIN</Text>
      </Pressable>
    </View>
  );
};

export default PinGate;
