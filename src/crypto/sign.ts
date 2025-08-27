import nacl from 'tweetnacl';

function toUint8Array(base64url: string): Uint8Array {
  const pad = base64url.length % 4 === 2 ? '==' : base64url.length % 4 === 3 ? '=' : '';
  const s = base64url.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return new Uint8Array(Buffer.from(s, 'base64'));
}

function fromUint8Array(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function sign(payload: string, privateKeyB64url: string): string {
  const sk = toUint8Array(privateKeyB64url);
  const message = new TextEncoder().encode(payload);
  const sig = nacl.sign.detached(message, sk);
  return fromUint8Array(sig);
}

export function verify(payload: string, sigB64url: string, publicKeyB64url: string): boolean {
  const pk = toUint8Array(publicKeyB64url);
  const sig = toUint8Array(sigB64url);
  const message = new TextEncoder().encode(payload);
  return nacl.sign.detached.verify(message, sig, pk);
}
