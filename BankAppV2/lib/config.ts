import Constants from "expo-constants";

interface AppExtra {
  API_URL?: string;
}

export function getApiBaseUrl(): string {
  const extra = (Constants.expoConfig?.extra || {}) as AppExtra;
  const url = extra.API_URL;
  if (typeof url === "string" && url.length > 0) return url.replace(/\/+$/, "");
  return "http://localhost:3000";
}


