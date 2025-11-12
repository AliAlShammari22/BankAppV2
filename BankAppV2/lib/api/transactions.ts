import { apiRequest } from "./client";

export interface Transaction {
  id: string;
  type: "deposit" | "withdraw" | "transfer";
  amount: number;
  createdAt: string;
  fromUser?: string | null;
  toUser?: string | null;
}

export function getMyTransactions(): Promise<{ transactions: Transaction[] } | Transaction[]> {
  // API may return either wrapped or raw; normalize in caller if needed
  return apiRequest({ path: "/mini-project/api/transactions/my" });
}

export function deposit(params: { amount: number }): Promise<{ balance: number }> {
  return apiRequest({
    path: "/mini-project/api/transactions/deposit",
    method: "PUT",
    body: JSON.stringify(params),
  });
}

export function withdraw(params: { amount: number }): Promise<{ balance: number }> {
  return apiRequest({
    path: "/mini-project/api/transactions/withdraw",
    method: "PUT",
    body: JSON.stringify(params),
  });
}

export function transfer(params: { username: string; amount: number }): Promise<{ balance: number }> {
  return apiRequest({
    path: `/mini-project/api/transactions/transfer/${encodeURIComponent(params.username)}`,
    method: "PUT",
    body: JSON.stringify({ amount: params.amount }),
  });
}


