import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { generateKeyPair } from '../crypto';
import { useAuthStore } from '../state/auth';

const Onboarding = () => {
  const nav = useNavigation<any>();
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const setPinFn = useAuthStore((s) => s.setPin);

  const onContinue = () => {
    const keys = generateKeyPair();
    setPinFn(pin);
    // Persist phone + keys in DB later
    nav.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: '700', marginBottom: 12 }}>Welcome</Text>
      <TextInput placeholder="Your phone (+E164)" value={phone} onChangeText={setPhone} style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <TextInput placeholder="Create PIN" keyboardType="number-pad" secureTextEntry value={pin} onChangeText={setPin} style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <Pressable onPress={onContinue} style={{ backgroundColor: '#0ea5e9', padding: 14, borderRadius: 12 }}>
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Continue</Text>
      </Pressable>
    </View>
  );
};

export default Onboarding;
