import CryptoJS from "crypto-js";
const SECRET_KEY = process.env.NEXT_PUBLIC_ENCRYPTION_KEY!;

export function encryptPassword(password: string): string {
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
}
