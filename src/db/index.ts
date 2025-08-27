import Realm from 'realm';
import { schemas } from './schemas';
import * as Keychain from 'react-native-keychain';

const KEYCHAIN_SERVICE = 'walletsms.realmKey';

export async function openRealm(): Promise<Realm> {
  const entry = await Keychain.getGenericPassword({ service: KEYCHAIN_SERVICE });
  if (!entry?.password) throw new Error('Missing realm key');
  const key = Buffer.from(entry.password, 'base64');
  return await Realm.open({ schema: schemas.map(s => (s as any).schema), schemaVersion: 1, encryptionKey: key });
}
