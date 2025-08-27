import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { buildSmsPayload } from '../sms';
import { useWalletStore } from '../state/wallet';
import SmsBridge from '../sms/bridge';

const Send = () => {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const applyOutgoing = useWalletStore((s) => s.applyOutgoing);

  const onSend = async () => {
    const cents = Math.round(parseFloat(amount || '0') * 100);
    if (cents <= 0) return Alert.alert('Enter amount');
    const { text, txid } = buildSmsPayload({ toPhoneE164: to, amountCents: cents, memo }, { phoneE164: '+000', deviceId: 'dev', publicKeyB64: 'pk' });
    applyOutgoing(cents);
    try {
      await SmsBridge.send(to, text, txid);
      Alert.alert('Sent', text);
    } catch (e: any) {
      Alert.alert('Send failed', e?.message || String(e));
    }
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: 12 }}>Send</Text>
      <TextInput placeholder="Recipient phone" value={to} onChangeText={setTo} style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <TextInput placeholder="Amount" keyboardType="decimal-pad" value={amount} onChangeText={setAmount} style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <TextInput placeholder="Memo (optional)" value={memo} onChangeText={setMemo} style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }} />
      <Pressable onPress={onSend} style={{ backgroundColor: '#16a34a', padding: 14, borderRadius: 12 }}>
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: '600' }}>Send SMS</Text>
      </Pressable>
    </View>
  );
};

export default Send;
