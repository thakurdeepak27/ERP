import axios from "axios";

async function getPublicIp(): Promise<string> {
  try {
    const res = await axios.get("https://api.ipify.org?format=json");
    return res.data.ip;
  } catch (err) {
    console.error("Failed to fetch public IP:", err);
    return "unknown";
  }
}

export default getPublicIp;
