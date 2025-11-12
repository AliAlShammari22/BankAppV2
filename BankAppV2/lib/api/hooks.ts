import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "./client";
import { accountsResponseSchema, type Account } from "./schemas";

async function fetchAccounts(): Promise<Account[]> {
  const json = await apiRequest<{ data: unknown }>({ path: "/accounts" });
  const parsed = accountsResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error("Invalid accounts response");
  }
  return parsed.data.data;
}

export function useAccountsQuery() {
  return useQuery({
    queryKey: ["accounts"],
    queryFn: fetchAccounts,
    staleTime: 30_000,
  });
}


