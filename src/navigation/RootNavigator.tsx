import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Onboarding from '../screens/Onboarding';
import Send from '../screens/Send';
import Receive from '../screens/Receive';
import History from '../screens/History';
import Settings from '../screens/Settings';
import Pin from '../screens/Pin';
import Debug from '../screens/Debug';
import PinGate from '../screens/PinGate';

export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  Send: undefined;
  Receive: undefined;
  History: undefined;
  Settings: undefined;
  Pin: { next?: keyof RootStackParamList } | undefined;
  Debug: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen
        name="Home"
        component={() => (
          <PinGate>
            <Home />
          </PinGate>
        )}
      />
      <Stack.Screen name="Send" component={Send} />
      <Stack.Screen name="Receive" component={Receive} />
      <Stack.Screen name="History" component={History} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="Pin" component={Pin} />
      <Stack.Screen name="Debug" component={Debug} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
