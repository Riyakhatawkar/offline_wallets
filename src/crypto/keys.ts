import 'react-native-get-random-values';
import nacl from 'tweetnacl';
import { v4 as uuidv4 } from 'uuid';
import * as Keychain from 'react-native-keychain';
import Realm from 'realm';

const KEYCHAIN_SERVICE = 'walletsms.realmKey';
const PRIVATE_KEY_WRAP_KEY_ALIAS = 'walletsms.pk.wrapkey';

export interface GeneratedKeys {
  publicKeyB64: string;
  privateKeyB64: string;
}

export function generateKeyPair(): GeneratedKeys {
  const kp = nacl.sign.keyPair();
  const publicKeyB64 = Buffer.from(kp.publicKey).toString('base64url');
  const privateKeyB64 = Buffer.from(kp.secretKey).toString('base64url');
  return { publicKeyB64, privateKeyB64 };
}

export async function getOrCreateRealmWrappedPrivateKey(realm: Realm): Promise<string> {
  const wrapKeyFromKeychain = await Keychain.getGenericPassword({ service: PRIVATE_KEY_WRAP_KEY_ALIAS });
  let wrapKey: string;
  if (!wrapKeyFromKeychain) {
    wrapKey = Buffer.from(nacl.randomBytes(32)).toString('base64url');
    await Keychain.setGenericPassword('u', wrapKey, { service: PRIVATE_KEY_WRAP_KEY_ALIAS, accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY });
  } else {
    wrapKey = wrapKeyFromKeychain.password;
  }

  // Ensure a realm encryption key exists, stored in Keychain
  const realmKeyEntry = await Keychain.getGenericPassword({ service: KEYCHAIN_SERVICE });
  if (!realmKeyEntry) {
    const key = Buffer.from(nacl.randomBytes(64)).toString('base64');
    await Keychain.setGenericPassword('u', key, { service: KEYCHAIN_SERVICE, accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY });
  }

  return wrapKey;
}
