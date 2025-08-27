import { ParsedTx } from '../types';

export function parseSmsPayload(text: string): ParsedTx {
  if (!text.startsWith('WLT1|TX|')) throw new Error('Unsupported version');
  const parts = text.split('|');
  if (parts.length < 7) throw new Error('Malformed');
  const version = 1;
  const txid = parts[2];
  const map = new Map<string, string>();
  for (let i = 3; i < parts.length; i++) {
    const seg = parts[i];
    const idx = seg.indexOf(':');
    if (idx === -1) continue;
    const k = seg.slice(0, idx);
    const v = seg.slice(idx + 1);
    map.set(k, v);
  }
  const from = map.get('from') || '';
  const to = map.get('to') || '';
  const amtStr = map.get('amt') || '0';
  const tsStr = map.get('ts') || '0';
  const nonce = map.get('n') || '';
  const memoEncoded = map.get('m');
  const sigB64url = map.get('sig') || '';
  const amountCents = Math.round(parseFloat(amtStr) * 100);
  const timestamp = parseInt(tsStr, 10);
  const memo = memoEncoded ? decodeURIComponent(memoEncoded) : undefined;
  const signingParts = ['WLT1', 'TX', txid, `from:${from}`, `to:${to}`, `amt:${amtStr}`, `ts:${tsStr}`, `n:${nonce}`];
  if (memoEncoded) signingParts.push(`m:${memoEncoded}`);
  const signingInput = signingParts.join('|');
  return { version, txid, from, to, amountCents, timestamp, nonce, memo, sigB64url, signingInput };
}
