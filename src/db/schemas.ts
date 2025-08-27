import Realm from 'realm';

export class UserProfile extends Realm.Object<UserProfile> {
  _id!: Realm.BSON.ObjectId;
  phoneE164!: string;
  deviceId!: string;
  publicKeyB64!: string;
  createdAt!: number;
  static schema: Realm.ObjectSchema = {
    name: 'UserProfile',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      phoneE164: 'string',
      deviceId: 'string',
      publicKeyB64: 'string',
      createdAt: 'int',
    },
  };
}

export class Wallet extends Realm.Object<Wallet> {
  _id!: Realm.BSON.ObjectId;
  balanceCents!: number;
  updatedAt!: number;
  static schema: Realm.ObjectSchema = {
    name: 'Wallet',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      balanceCents: 'int',
      updatedAt: 'int',
    },
  };
}

export class Contact extends Realm.Object<Contact> {
  _id!: Realm.BSON.ObjectId;
  phoneE164!: string;
  publicKeyB64!: string;
  label?: string;
  trusted!: boolean;
  createdAt!: number;
  static schema: Realm.ObjectSchema = {
    name: 'Contact',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      phoneE164: 'string',
      publicKeyB64: 'string',
      label: 'string?',
      trusted: 'bool',
      createdAt: 'int',
    },
  };
}

export class Transaction extends Realm.Object<Transaction> {
  id!: string;
  direction!: 'SENT' | 'RECEIVED';
  counterpartyPhone!: string;
  amountCents!: number;
  memo?: string;
  timestamp!: number;
  nonce!: string;
  status!: string;
  raw!: string;
  signatureB64!: string;
  verified!: boolean;
  deliveryMeta?: { smsId?: string; errorCode?: number; retries: number };
  createdAt!: number;
  updatedAt!: number;
  static schema: Realm.ObjectSchema = {
    name: 'Transaction',
    primaryKey: 'id',
    properties: {
      id: 'string',
      direction: 'string',
      counterpartyPhone: 'string',
      amountCents: 'int',
      memo: 'string?',
      timestamp: 'int',
      nonce: 'string',
      status: 'string',
      raw: 'string',
      signatureB64: 'string',
      verified: 'bool',
      deliveryMeta: 'mixed?',
      createdAt: 'int',
      updatedAt: 'int',
    },
  };
}

export class Settings extends Realm.Object<Settings> {
  _id!: Realm.BSON.ObjectId;
  autoLockMs!: number;
  lastLockAt!: number;
  cloudEnabled!: boolean;
  lastBackupAt!: number;
  static schema: Realm.ObjectSchema = {
    name: 'Settings',
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      autoLockMs: 'int',
      lastLockAt: 'int',
      cloudEnabled: 'bool',
      lastBackupAt: 'int',
    },
  };
}

export const schemas = [UserProfile, Wallet, Contact, Transaction, Settings];
