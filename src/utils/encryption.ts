// utils/encryptPassword.ts
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'mySecretKey'; // SAME as backend

export function encryptPassword(password: string): string {
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
}
