import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Animated, Image, Pressable, RefreshControl, Text, TextInput, View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ProfileScreenSkeleton } from "../../components/ui/loading-skeleton";
import { authUpdateProfile } from "../../lib/api/auth";
import { useSession } from "../../lib/session";
import { showErrorAlert } from "../../lib/ui/alerts";
import { isHttpUrl } from "../../lib/utils/url";
import { colors, shadows, borderRadius, spacing } from "../../lib/ui/theme";

export default function Profile() {
  const { user, refreshMe, signOut } = useSession();
  const [imageUrl, setImageUrl] = useState(user?.image ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  /**
   * Loads user profile data
   * @param isRefresh - Whether this is a pull-to-refresh action
   */
  async function loadProfile(isRefresh = false) {
    try {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      await refreshMe();
    } catch (e) {
      const msg = (e as Error).message;
      if (msg.includes("401") || msg.includes("403")) {
        await signOut();
        return;
      }
      if (!isRefresh) {
        showErrorAlert(msg, "Failed to load profile");
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    if (!user) {
      loadProfile();
    } else {
      // Animate content on mount
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setImageUrl(user?.image ?? "");
  }, [user?.image]);

  async function handleSave() {
    const trimmed = imageUrl.trim();
    if (trimmed && !isHttpUrl(trimmed)) {
      showErrorAlert("Image must be a public URL (http/https).", "Invalid image URL");
      return;
    }
    setIsSaving(true);
    try {
      await authUpdateProfile({ image: trimmed });
      await refreshMe();
    } catch (e) {
      showErrorAlert((e as Error).message, "Update failed");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.container}
      >
        <SafeAreaView style={styles.container} edges={['top']}>
          <ProfileScreenSkeleton />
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
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => loadProfile(true)}
              tintColor={colors.white}
              colors={[colors.primary]}
              progressBackgroundColor={colors.glassLight}
            />
          }
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <View style={styles.avatarSection}>
              {isHttpUrl(user?.image || "") ? (
                <Image
                  source={{ uri: user?.image || "" }}
                  style={styles.avatar}
                />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>
                    {user?.username?.slice(0, 1)?.toUpperCase() || "U"}
                  </Text>
                </View>
              )}
              <View style={styles.avatarBorder} />
            </View>

            <BlurView intensity={40} style={styles.infoCard}>
              <View style={styles.infoContent}>
              <View style={styles.infoRow}>
                <Ionicons name="person" size={20} color={colors.white} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Username</Text>
                  <Text style={styles.infoValue}>{user?.username}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Ionicons name="wallet" size={20} color={colors.white} />
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Balance</Text>
                  <Text style={styles.infoValue}>
                    {new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(
                      user?.balance ?? 0
                    )}
                  </Text>
                </View>
              </View>
            </View>
          </BlurView>

          <BlurView intensity={40} style={styles.formCard}>
            <View style={styles.formContent}>
              <Text style={styles.formTitle}>Update Profile Picture</Text>

              <View style={styles.inputContainer}>
                <Ionicons name="image-outline" size={20} color={colors.white} style={styles.inputIcon} />
                <TextInput
                  value={imageUrl}
                  onChangeText={setImageUrl}
                  placeholder="https://example.com/avatar.png"
                  placeholderTextColor={colors.gray[400]}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.input}
                />
              </View>

              <Pressable
                onPress={handleSave}
                disabled={isSaving}
                style={({ pressed }) => [
                  styles.saveButton,
                  isSaving && styles.saveButtonDisabled,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                {isSaving ? (
                  <ActivityIndicator color={colors.primary} />
                ) : (
                  <>
                    <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                  </>
                )}
              </Pressable>
            </View>
          </BlurView>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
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
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  header: {
    paddingTop: spacing.md,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.white,
  },
  avatarSection: {
    alignItems: "center",
    marginVertical: spacing.lg,
    position: "relative",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 4,
    borderColor: colors.white,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: borderRadius.full,
    backgroundColor: colors.glassLight,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontWeight: "800",
    fontSize: 48,
    color: colors.white,
  },
  avatarBorder: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: colors.glassBorder,
  },
  infoCard: {
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  infoContent: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.7,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
  },
  divider: {
    height: 1,
    backgroundColor: colors.glassBorder,
  },
  formCard: {
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.md,
  },
  formContent: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
  },
  inputIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    padding: spacing.lg,
    fontSize: 16,
    color: colors.white,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginTop: spacing.sm,
    ...shadows.md,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 16,
  },
  buttonPressed: {
    opacity: 0.8,
  },
});


