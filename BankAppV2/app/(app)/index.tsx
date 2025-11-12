import { useEffect, useMemo, useRef, useState } from "react";
import { Animated, FlatList, Pressable, RefreshControl, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ActionsPanel } from "../../components/transactions/actions-panel";
import { HomeScreenSkeleton } from "../../components/ui/loading-skeleton";
import { TransactionEmptyState } from "../../components/ui/empty-state";
import { getMyTransactions, type Transaction } from "../../lib/api/transactions";
import { useDeposit, useWithdraw } from "../../lib/features/transactions/hooks";
import { useSession } from "../../lib/session";
import { showErrorAlert } from "../../lib/ui/alerts";
import { colors, shadows, borderRadius, spacing } from "../../lib/ui/theme";

export default function Home() {
  const { user, refreshMe, signOut } = useSession();
  const [transactions, setTransactions] = useState<Transaction[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  /**
   * Loads transactions and user data
   * @param isRefresh - Whether this is a pull-to-refresh action
   */
  async function loadData(isRefresh = false) {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);
      await refreshMe();
      const res = await getMyTransactions();
      const list = Array.isArray(res) ? res : res.transactions;
      setTransactions(list || []);
    } catch (e) {
      setError((e as Error).message);
      const msg = String((e as Error).message || "");
      if (msg.includes("401") || msg.includes("403")) {
        // Session likely expired or unauthorized: sign out to redirect
        await signOut();
        return;
      }
      if (!isRefresh) {
        showErrorAlert((e as Error).message, "Failed to load data");
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const depositMutation = useDeposit(
    async () => {
      setActionError(null);
      // refresh list after successful deposit
      const res = await getMyTransactions();
      const list = Array.isArray(res) ? res : res.transactions;
      setTransactions(list || []);
    },
    (message) => setActionError(message)
  );

  const withdrawMutation = useWithdraw(
    async () => {
      setActionError(null);
      const res = await getMyTransactions();
      const list = Array.isArray(res) ? res : res.transactions;
      setTransactions(list || []);
    },
    (message) => setActionError(message)
  );

  const header = useMemo(
    () => (
      <View style={styles.headerContainer}>
        <Pressable
          accessibilityRole="button"
          onPress={signOut}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.white} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>

        <BlurView intensity={40} style={styles.balanceCard}>
          <View style={styles.balanceContent}>
            <View>
              <Text style={styles.greeting}>Hello, {user?.username}</Text>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balanceAmount}>
                {new Intl.NumberFormat(undefined, {
                  style: "currency",
                  currency: "USD",
                }).format(user?.balance ?? 0)}
              </Text>
            </View>
            <View style={styles.walletIconContainer}>
              <Ionicons name="wallet" size={32} color={colors.white} />
            </View>
          </View>
        </BlurView>

        <ActionsPanel
          onDeposit={async (amount) => {
            await depositMutation.mutateAsync({ amount });
          }}
          onWithdraw={async (amount) => {
            await withdrawMutation.mutateAsync({ amount });
          }}
          isProcessing={depositMutation.isPending || withdrawMutation.isPending}
          error={actionError}
        />

        <Text style={styles.sectionTitle}>Recent Transactions</Text>
      </View>
    ),
    [user, depositMutation, withdrawMutation, signOut, actionError]
  );

  if (isLoading) {
    return (
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.container}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <HomeScreenSkeleton />
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.container}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <View style={styles.centerContent}>
            <Ionicons name="alert-circle" size={48} color={colors.white} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd]}
      style={styles.container}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <FlatList
          data={transactions || []}
          keyExtractor={(t: any, idx) => t?.id ?? t?._id ?? `${t?.type ?? "tx"}-${t?.createdAt ?? "time"}-${idx}`}
          ListHeaderComponent={header}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => loadData(true)}
              tintColor={colors.white}
              colors={[colors.primary]}
              progressBackgroundColor={colors.glassLight}
            />
          }
          renderItem={({ item, index }) => (
            <TransactionItem item={item} index={index} />
          )}
          ListEmptyComponent={<TransactionEmptyState />}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

/**
 * Animated Transaction Item Component
 * Features smooth fade-in and slide-up animation
 */
function TransactionItem({ item, index }: { item: Transaction; index: number }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 50, // Staggered animation
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, index]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }],
      }}
    >
      <BlurView intensity={30} style={styles.transactionCard}>
        <View style={styles.transactionContent}>
          <View style={styles.transactionLeft}>
            <View style={[
              styles.transactionIconContainer,
              { backgroundColor: item.type === "deposit" ? colors.successLight : colors.dangerLight }
            ]}>
              <Ionicons
                name={item.type === "deposit" ? "arrow-down" : "arrow-up"}
                size={20}
                color={colors.white}
              />
            </View>
            <View>
              <Text style={styles.transactionType}>{item.type}</Text>
              <Text style={styles.transactionDate}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </View>
          </View>
          <Text style={[
            styles.transactionAmount,
            { color: item.type === "deposit" ? colors.successLight : colors.dangerLight }
          ]}>
            {item.type === "deposit" ? "+ " : "- "}
            {new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(item.amount)}
          </Text>
        </View>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.lg,
  },
  errorText: {
    color: colors.white,
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: spacing.xl,
  },
  headerContainer: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  signOutButton: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: borderRadius.md,
  },
  signOutText: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 14,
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
  greeting: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  balanceLabel: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.7,
    marginBottom: spacing.xs,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.white,
  },
  walletIconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
    marginTop: spacing.md,
  },
  listContent: {
    paddingBottom: spacing.xxl,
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
  transactionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
  transactionType: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
    textTransform: "capitalize",
  },
  transactionDate: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.7,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: "700",
  },
  buttonPressed: {
    opacity: 0.7,
  },
});


