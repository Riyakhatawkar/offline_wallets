import { DraftTx, SenderProfile, SmsPayloadResult } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { sign } from '../crypto';

function centsToDecimalString(cents: number): string {
  const signPrefix = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const major = Math.floor(abs / 100);
  const minor = abs % 100;
  return `${signPrefix}${major}.${minor.toString().padStart(2, '0')}`;
}

function urlEncodeMemo(memo?: string): string | undefined {
  if (!memo) return undefined;
  return encodeURIComponent(memo);
}

export function buildSmsPayload(tx: DraftTx, sender: SenderProfile, privateKeyB64url?: string): SmsPayloadResult {
  const txid = uuidv4().replace(/-/g, '');
  const nonce = Math.random().toString(16).slice(2, 10);
  const ts = Math.floor(Date.now() / 1000);
  const parts: string[] = [
    'WLT1',
    'TX',
    txid,
    `from:${sender.phoneE164}`,
    `to:${tx.toPhoneE164}`,
    `amt:${centsToDecimalString(tx.amountCents)}`,
    `ts:${ts}`,
    `n:${nonce}`,
  ];
  const encodedMemo = urlEncodeMemo(tx.memo);
  if (encodedMemo) parts.push(`m:${encodedMemo}`);
  const signingInput = parts.join('|');
  let text = signingInput;
  if (privateKeyB64url) {
    const sig = sign(signingInput, privateKeyB64url);
    text = `${signingInput}|sig:${sig}`;
  }
  return { text, txid };
}
