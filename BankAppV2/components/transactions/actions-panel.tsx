/**
 * Actions Panel Component
 *
 * Provides deposit and withdraw functionality with a modern glassy UI
 * Features:
 * - Amount input with validation
 * - Deposit/withdraw buttons with icons
 * - Error message display
 * - Loading states during processing
 */

import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { colors, shadows, borderRadius, spacing } from "../../lib/ui/theme";

/**
 * Props for ActionsPanel component
 */
interface ActionsPanelProps {
  onDeposit: (amount: number) => Promise<void> | void;
  onWithdraw: (amount: number) => Promise<void> | void;
  isProcessing?: boolean; // Whether a transaction is in progress
  error?: string | null;  // Error message to display
}

/**
 * ActionsPanel - Quick deposit/withdraw interface
 *
 * Allows users to enter an amount and perform deposit or withdraw operations
 * Validates input and clears field after successful transaction
 */
export function ActionsPanel({ onDeposit, onWithdraw, isProcessing = false, error }: ActionsPanelProps) {
  const [amountText, setAmountText] = useState("");

  /**
   * Parses amount text input to a valid number
   * Rounds to 2 decimal places for currency
   *
   * @param text - User input string
   * @returns Parsed number or NaN if invalid
   */
  function parseAmount(text: string): number {
    const value = Number(text);
    if (!Number.isFinite(value)) return NaN;
    // Round to 2 decimal places for currency
    return Math.round(value * 100) / 100;
  }

  const amount = parseAmount(amountText);
  const isAmountValid = Number.isFinite(amount) && amount > 0;

  /**
   * Handles deposit button press
   * Validates amount, calls onDeposit, and clears input on success
   */
  async function handleDeposit() {
    if (!isAmountValid) return;
    await onDeposit(amount);
    setAmountText(""); // Clear input after successful deposit
  }

  /**
   * Handles withdraw button press
   * Validates amount, calls onWithdraw, and clears input on success
   */
  async function handleWithdraw() {
    if (!isAmountValid) return;
    await onWithdraw(amount);
    setAmountText(""); // Clear input after successful withdrawal
  }

  return (
    <BlurView intensity={40} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Quick Actions</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.currencySymbol}>$</Text>
          <TextInput
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={colors.gray[400]}
            value={amountText}
            onChangeText={setAmountText}
            style={styles.input}
          />
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={16} color={colors.dangerLight} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.buttonRow}>
          <Pressable
            onPress={handleDeposit}
            disabled={isProcessing || !isAmountValid}
            style={({ pressed }) => [
              styles.actionButton,
              styles.depositButton,
              (isProcessing || !isAmountValid) && styles.disabledButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            {isProcessing ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <>
                <Ionicons name="arrow-down-circle" size={20} color={colors.white} />
                <Text style={styles.buttonText}>Deposit</Text>
              </>
            )}
          </Pressable>

          <Pressable
            onPress={handleWithdraw}
            disabled={isProcessing || !isAmountValid}
            style={({ pressed }) => [
              styles.actionButton,
              styles.withdrawButton,
              (isProcessing || !isAmountValid) && styles.disabledButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            {isProcessing ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <>
                <Ionicons name="arrow-up-circle" size={20} color={colors.white} />
                <Text style={styles.buttonText}>Withdraw</Text>
              </>
            )}
          </Pressable>
        </View>
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
    marginBottom: spacing.xs,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.white,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    padding: spacing.lg,
    fontSize: 18,
    fontWeight: "600",
    color: colors.white,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: colors.dangerLight,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
  },
  errorText: {
    color: colors.dangerLight,
    fontSize: 14,
    flex: 1,
  },
  buttonRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...shadows.md,
  },
  depositButton: {
    backgroundColor: colors.success,
  },
  withdrawButton: {
    backgroundColor: colors.danger,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});


