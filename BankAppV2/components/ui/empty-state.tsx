/**
 * Empty State Component
 *
 * Friendly empty state messages with icons
 * Features:
 * - Customizable icon and message
 * - Optional action button
 * - Smooth fade-in animation
 */

import { useEffect, useRef } from "react";
import { Animated, Pressable, Text, View, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { colors, borderRadius, spacing, shadows } from "../../lib/ui/theme";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Empty State - Friendly message when there's no data
 *
 * Displays an icon, title, optional message, and optional action button
 */
export function EmptyState({
  icon = "file-tray-outline",
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <BlurView intensity={20} style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name={icon} size={56} color={colors.white} />
          </View>

          <Text style={styles.title}>{title}</Text>

          {message && <Text style={styles.message}>{message}</Text>}

          {actionLabel && onAction && (
            <Pressable
              onPress={onAction}
              style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
              accessibilityRole="button"
            >
              <Text style={styles.actionButtonText}>{actionLabel}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.primary} />
            </Pressable>
          )}
        </View>
      </BlurView>
    </Animated.View>
  );
}

/**
 * Transaction Empty State
 */
export function TransactionEmptyState() {
  return (
    <EmptyState
      icon="receipt-outline"
      title="No Transactions Yet"
      message="Start by making a deposit or withdrawal using the actions above"
    />
  );
}

/**
 * Users Empty State
 */
export function UsersEmptyState() {
  return (
    <EmptyState
      icon="people-outline"
      title="No Users Found"
      message="There are no other users in the system at the moment"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: "hidden",
    ...shadows.md,
  },
  content: {
    padding: spacing.xxl * 1.5,
    alignItems: "center",
    gap: spacing.md,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 2,
    borderColor: colors.glassBorder,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.white,
    textAlign: "center",
  },
  message: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.8,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
    ...shadows.sm,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  actionButtonPressed: {
    opacity: 0.8,
  },
});
