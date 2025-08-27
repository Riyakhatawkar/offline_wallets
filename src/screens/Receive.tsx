import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import SmsBridge from '../sms/bridge';
import { parseSmsPayload } from '../sms';
import { verify } from '../crypto';
import { useWalletStore } from '../state/wallet';

const Receive = () => {
  const [last, setLast] = useState<string>('');
  const applyIncoming = useWalletStore((s) => s.applyIncoming);
  useEffect(() => {
    SmsBridge.onIncoming(({ raw }) => {
      setLast(raw);
      try {
        const parsed = parseSmsPayload(raw);
        // Verification with stored public key is left for full implementation
        applyIncoming(parsed.amountCents);
      } catch (e) {
        // ignore
      }
    });
  }, [applyIncoming]);

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: 12 }}>Receive</Text>
      <Text>Listening for incoming SMS...</Text>
      <Text style={{ marginTop: 12 }}>{last}</Text>
    </View>
  );
};

export default Receive;
