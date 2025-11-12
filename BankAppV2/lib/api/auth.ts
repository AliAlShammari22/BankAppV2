import { apiRequest } from "./client";

export interface AuthUser {
  id: string;
  username: string;
  image?: string | null;
  balance?: number;
}

export async function authLogin(params: {
  username: string;
  password: string;
}): Promise<{ token: string }> {
  return apiRequest({
    path: "/mini-project/api/auth/login",
    method: "POST",
    body: JSON.stringify(params),
    auth: false,
  });
}

export async function authRegister(params: {
  username: string;
  password: string;
  image?: string;
}): Promise<{ token?: string }> {
  return apiRequest({
    path: "/mini-project/api/auth/register",
    method: "POST",
    body: JSON.stringify(params),
    auth: false,
  });
}

export function authMe(): Promise<AuthUser> {
  return apiRequest({ path: "/mini-project/api/auth/me" });
}

export function authUpdateProfile(params: {
  image: string;
}): Promise<AuthUser> {
  return apiRequest({
    path: "/mini-project/api/auth/profile",
    method: "PUT",
    body: JSON.stringify(params),
  });
}


