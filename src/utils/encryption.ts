import { Password } from "@mui/icons-material";
import CryptoJS from "crypto-js";
const SECRET_KEY = process.env.NEXT_PUBLIC_ENCRYPTION_KEY!;

export function encryptPassword(password: string): string {
  console.log("Encryption Key:", SECRET_KEY, Password);
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
}
