import { NativeModules, NativeEventEmitter, Platform } from 'react-native';

type SentEvent = { requestId: string; status: 'SENT' | 'ERROR'; errorCode?: number };
type DeliveredEvent = { requestId: string; status: 'DELIVERED' | 'ERROR'; errorCode?: number };
type IncomingEvent = { raw: string };

const MODULE = NativeModules.SmsSenderModule as {
  send(phone: string, message: string, requestId: string): Promise<void>;
} | undefined;

const emitter = Platform.OS === 'android' && MODULE ? new NativeEventEmitter(MODULE) : null;

const listeners: { onSent?: (e: SentEvent) => void; onDelivered?: (e: DeliveredEvent) => void; onIncoming?: (e: IncomingEvent) => void } = {};

if (emitter) {
  emitter.addListener('WALLET_SMS_SENT', (e: SentEvent) => listeners.onSent?.(e));
  emitter.addListener('WALLET_SMS_DELIVERED', (e: DeliveredEvent) => listeners.onDelivered?.(e));
  emitter.addListener('WALLET_SMS_INCOMING', (e: IncomingEvent) => listeners.onIncoming?.(e));
}

export default {
  async send(phone: string, message: string, requestId: string) {
    if (!MODULE) throw new Error('SmsSenderModule not available');
    return MODULE.send(phone, message, requestId);
  },
  onSent(cb: (e: SentEvent) => void) {
    listeners.onSent = cb;
  },
  onDelivered(cb: (e: DeliveredEvent) => void) {
    listeners.onDelivered = cb;
  },
  onIncoming(cb: (e: IncomingEvent) => void) {
    listeners.onIncoming = cb;
  },
};
