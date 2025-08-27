export type Direction = 'SENT' | 'RECEIVED';

export type TxStatus =
  | 'DRAFT'
  | 'SENDING'
  | 'SENT'
  | 'DELIVERED'
  | 'APPLIED'
  | 'FAILED_TEMP'
  | 'FAILED_PERM'
  | 'INCOMING'
  | 'VERIFIED'
  | 'UNVERIFIED';

export interface DraftTx {
  toPhoneE164: string;
  amountCents: number;
  memo?: string;
}

export interface SenderProfile {
  phoneE164: string;
  deviceId: string;
  publicKeyB64: string;
}

export interface ParsedTx {
  version: number; // 1 for WLT1
  txid: string;
  from: string;
  to: string;
  amountCents: number;
  timestamp: number;
  nonce: string;
  memo?: string;
  sigB64url: string;
  signingInput: string;
}

export interface SmsPayloadResult {
  text: string;
  txid: string;
}
