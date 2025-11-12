import { useEffect, useRef, useState } from "react";
import { Animated, FlatList, Image, RefreshControl, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { UsersScreenSkeleton } from "../../components/ui/loading-skeleton";
import { UsersEmptyState } from "../../components/ui/empty-state";
import { listUsers, type PublicUser } from "../../lib/api/users";
import { showErrorAlert } from "../../lib/ui/alerts";
import { isHttpUrl } from "../../lib/utils/url";
import { colors, shadows, borderRadius, spacing } from "../../lib/ui/theme";

export default function Users() {
  const [users, setUsers] = useState<PublicUser[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Loads users from the API
   * @param isRefresh - Whether this is a pull-to-refresh action
   */
  async function loadUsers(isRefresh = false) {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);
      const data = await listUsers();
      setUsers(data || []);
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg);
      if (!isRefresh) {
        showErrorAlert(msg, "Failed to load users");
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  if (isLoading) {
    return (
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.container}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <UsersScreenSkeleton />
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
          data={users || []}
          keyExtractor={(u, idx) => u.id ?? `${u.username}-${idx}`}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => loadUsers(true)}
              tintColor={colors.white}
              colors={[colors.primary]}
              progressBackgroundColor={colors.glassLight}
            />
          }
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Community</Text>
              <Text style={styles.headerSubtitle}>{users?.length || 0} members</Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <UserItem item={item} index={index} />
          )}
          ListEmptyComponent={<UsersEmptyState />}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

/**
 * Animated User Item Component
 * Features smooth fade-in and slide-up animation
 */
function UserItem({ item, index }: { item: PublicUser; index: number }) {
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
      <BlurView intensity={30} style={styles.userCard}>
        <View style={styles.userContent}>
          {isHttpUrl(item.image) ? (
            <Image
              source={{ uri: item.image ?? undefined }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {item.username?.slice(0, 1)?.toUpperCase() || "U"}
              </Text>
            </View>
          )}
          <View style={styles.userInfo}>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.userId}>{item.id}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.white} style={styles.chevron} />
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
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.8,
  },
  listContent: {
    paddingBottom: spacing.xxl,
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
  avatar: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 2,
    borderColor: colors.glassBorder,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 2,
    borderColor: colors.glassBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontWeight: "700",
    fontSize: 20,
    color: colors.white,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontWeight: "700",
    fontSize: 18,
    color: colors.white,
    marginBottom: 2,
  },
  userId: {
    color: colors.white,
    opacity: 0.6,
    fontSize: 12,
  },
  chevron: {
    opacity: 0.5,
  },
});


