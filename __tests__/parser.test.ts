import { parseSmsPayload } from '../src/sms/parser';
import { buildSmsPayload } from '../src/sms/payload';

test('parses payload roundtrip without signature', () => {
  const { text } = buildSmsPayload({ toPhoneE164: '+123', amountCents: 1234, memo: 'hi' }, { phoneE164: '+999', deviceId: 'dev', publicKeyB64: 'pk' });
  const parsed = parseSmsPayload(text);
  expect(parsed.from).toBe('+999');
  expect(parsed.to).toBe('+123');
  expect(parsed.amountCents).toBe(1234);
  expect(parsed.memo).toBe('hi');
});
