import crypto from 'crypto';

function deriveKey(passphrase: string, salt: Uint8Array, iterations = 120000): Uint8Array {
  return crypto.pbkdf2Sync(passphrase, Buffer.from(salt), iterations, 32, 'sha256');
}

export function encryptBackup(json: string, passphrase: string): { blob: Uint8Array; meta: { saltB64: string; ivB64: string; iterations: number; } } {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = deriveKey(passphrase, salt);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(json, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  const blob = Buffer.concat([salt, iv, tag, ciphertext]);
  return { blob, meta: { saltB64: salt.toString('base64'), ivB64: iv.toString('base64'), iterations: 120000 } };
}

export function decryptBackup(blob: Uint8Array, passphrase: string): string {
  const buf = Buffer.from(blob);
  const salt = buf.subarray(0, 16);
  const iv = buf.subarray(16, 28);
  const tag = buf.subarray(28, 44);
  const ciphertext = buf.subarray(44);
  const key = deriveKey(passphrase, salt);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const out = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return out.toString('utf8');
}
