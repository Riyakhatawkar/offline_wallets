import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useAuthStore } from '../state/auth';
import { useNavigation } from '@react-navigation/native';

const Pin = () => {
  const [pin, setPin] = useState('');
  const unlock = useAuthStore((s) => s.unlock);
  const nav = useNavigation<any>();
  const onUnlock = () => {
    if (unlock(pin)) {
      nav.goBack();
    } else {
      Alert.alert('Wrong PIN');
    }
  };
  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: 12 }}>Enter PIN</Text>
      <TextInput value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <Pressable onPress={onUnlock} style={{ backgroundColor: '#111827', padding: 14, borderRadius: 12 }}>
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Unlock</Text>
      </Pressable>
    </View>
  );
};

export default Pin;
