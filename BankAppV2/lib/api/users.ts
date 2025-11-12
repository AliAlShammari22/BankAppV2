import { apiRequest } from "./client";

export interface PublicUser {
  id: string;
  username: string;
  image?: string | null;
}

export function listUsers(): Promise<PublicUser[]> {
  return apiRequest({ path: "/mini-project/api/auth/users" });
}

export function getUserById(userId: string): Promise<PublicUser> {
  return apiRequest({ path: `/mini-project/api/auth/user/${encodeURIComponent(userId)}` });
}


