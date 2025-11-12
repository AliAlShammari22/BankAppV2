/**
 * Loading Skeleton Component
 *
 * Animated skeleton placeholders for better perceived performance
 * Features:
 * - Shimmer animation effect
 * - Configurable size and shape
 * - Multiple preset layouts for different content types
 */

import { useEffect, useRef } from "react";
import { Animated, View, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { colors, borderRadius, spacing, shadows } from "../../lib/ui/theme";

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

/**
 * Basic skeleton component with shimmer animation
 */
export function Skeleton({ width = "100%", height = 20, borderRadius: radius = 8, style }: SkeletonProps) {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: radius,
          backgroundColor: colors.glassLight,
          opacity,
        },
        style,
      ]}
    />
  );
}

/**
 * Transaction card skeleton
 */
export function TransactionSkeleton() {
  return (
    <BlurView intensity={30} style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <Skeleton width={40} height={40} borderRadius={borderRadius.full} />
          <View style={{ flex: 1 }}>
            <Skeleton width="60%" height={16} style={{ marginBottom: 8 }} />
            <Skeleton width="40%" height={12} />
          </View>
        </View>
        <Skeleton width={80} height={20} />
      </View>
    </BlurView>
  );
}

/**
 * User card skeleton
 */
export function UserSkeleton() {
  return (
    <BlurView intensity={30} style={styles.userCard}>
      <View style={styles.userContent}>
        <Skeleton width={56} height={56} borderRadius={borderRadius.full} />
        <View style={{ flex: 1 }}>
          <Skeleton width="50%" height={18} style={{ marginBottom: 6 }} />
          <Skeleton width="30%" height={12} />
        </View>
        <Skeleton width={20} height={20} borderRadius={4} />
      </View>
    </BlurView>
  );
}

/**
 * Balance card skeleton
 */
export function BalanceSkeleton() {
  return (
    <BlurView intensity={40} style={styles.balanceCard}>
      <View style={styles.balanceContent}>
        <View style={{ flex: 1 }}>
          <Skeleton width="40%" height={16} style={{ marginBottom: 8 }} />
          <Skeleton width="30%" height={14} style={{ marginBottom: 8 }} />
          <Skeleton width="60%" height={32} />
        </View>
        <Skeleton width={64} height={64} borderRadius={borderRadius.full} />
      </View>
    </BlurView>
  );
}

/**
 * Full page skeleton for home screen
 */
export function HomeScreenSkeleton() {
  return (
    <View style={styles.screenContainer}>
      <View style={{ padding: spacing.lg, gap: spacing.lg }}>
        {/* Sign out button skeleton */}
        <View style={{ alignSelf: "flex-end" }}>
          <Skeleton width={100} height={32} borderRadius={borderRadius.md} />
        </View>

        {/* Balance card */}
        <BalanceSkeleton />

        {/* Actions panel */}
        <BlurView intensity={40} style={styles.actionsCard}>
          <View style={{ padding: spacing.lg, gap: spacing.md }}>
            <Skeleton width="40%" height={16} />
            <Skeleton width="100%" height={48} borderRadius={borderRadius.md} />
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <Skeleton width="48%" height={44} borderRadius={borderRadius.md} />
              <Skeleton width="48%" height={44} borderRadius={borderRadius.md} />
            </View>
          </View>
        </BlurView>

        {/* Section title */}
        <Skeleton width="50%" height={18} style={{ marginTop: spacing.md }} />
      </View>

      {/* Transaction skeletons */}
      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md }}>
        <TransactionSkeleton />
        <TransactionSkeleton />
        <TransactionSkeleton />
      </View>
    </View>
  );
}

/**
 * Users screen skeleton
 */
export function UsersScreenSkeleton() {
  return (
    <View style={styles.screenContainer}>
      <View style={{ padding: spacing.lg, paddingBottom: spacing.md }}>
        <Skeleton width="40%" height={32} style={{ marginBottom: spacing.xs }} />
        <Skeleton width="30%" height={16} />
      </View>
      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.md }}>
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
        <UserSkeleton />
      </View>
    </View>
  );
}

/**
 * Profile screen skeleton
 */
export function ProfileScreenSkeleton() {
  return (
    <View style={styles.screenContainer}>
      <View style={{ padding: spacing.lg, gap: spacing.xl }}>
        {/* Header */}
        <View style={{ paddingTop: spacing.md }}>
          <Skeleton width="40%" height={32} />
        </View>

        {/* Avatar */}
        <View style={{ alignItems: "center", marginVertical: spacing.lg }}>
          <Skeleton width={120} height={120} borderRadius={borderRadius.full} />
        </View>

        {/* Info card */}
        <BlurView intensity={40} style={styles.profileCard}>
          <View style={{ padding: spacing.xl, gap: spacing.lg }}>
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <Skeleton width={20} height={20} borderRadius={4} />
              <View style={{ flex: 1 }}>
                <Skeleton width="30%" height={12} style={{ marginBottom: 6 }} />
                <Skeleton width="50%" height={18} />
              </View>
            </View>
            <Skeleton width="100%" height={1} />
            <View style={{ flexDirection: "row", gap: spacing.md }}>
              <Skeleton width={20} height={20} borderRadius={4} />
              <View style={{ flex: 1 }}>
                <Skeleton width="30%" height={12} style={{ marginBottom: 6 }} />
                <Skeleton width="40%" height={18} />
              </View>
            </View>
          </View>
        </BlurView>

        {/* Form card */}
        <BlurView intensity={40} style={styles.profileCard}>
          <View style={{ padding: spacing.xl, gap: spacing.lg }}>
            <Skeleton width="60%" height={18} />
            <Skeleton width="100%" height={48} borderRadius={borderRadius.md} />
            <Skeleton width="100%" height={48} borderRadius={borderRadius.md} />
          </View>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  transactionCard: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  transactionContent: {
    padding: spacing.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flex: 1,
  },
  userCard: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  userContent: {
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  balanceCard: {
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.lg,
  },
  balanceContent: {
    padding: spacing.xl,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionsCard: {
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  profileCard: {
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
});
