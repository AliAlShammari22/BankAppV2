import { useMutation } from "@tanstack/react-query";
import { deposit as depositApi, withdraw as withdrawApi } from "../../api/transactions";
import { useSession } from "../../session";
import { showErrorAlert } from "../../ui/alerts";

interface AmountPayload {
  amount: number;
}

export function useDeposit(onSuccess?: () => void, onError?: (message: string) => void) {
  const { refreshMe } = useSession();
  return useMutation({
    mutationFn: async ({ amount }: AmountPayload) => {
      if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter a valid positive amount");
      return depositApi({ amount });
    },
    onSuccess: async () => {
      await refreshMe();
      onSuccess?.();
    },
    onError: (e) => {
      const msg = (e as Error).message;
      showErrorAlert(msg, "Deposit failed");
      onError?.(msg);
    },
  });
}

export function useWithdraw(onSuccess?: () => void, onError?: (message: string) => void) {
  const { refreshMe } = useSession();
  return useMutation({
    mutationFn: async ({ amount }: AmountPayload) => {
      if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter a valid positive amount");
      return withdrawApi({ amount });
    },
    onSuccess: async () => {
      await refreshMe();
      onSuccess?.();
    },
    onError: (e) => {
      const msg = (e as Error).message;
      showErrorAlert(msg, "Withdraw failed");
      onError?.(msg);
    },
  });
}


