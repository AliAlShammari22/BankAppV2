/**
 * Sign In Screen
 *
 * Provides user authentication with username/password
 * Features:
 * - Input validation
 * - Error handling and display
 * - Loading states
 * - Navigation to create account
 * - Modern glassy UI design
 */

import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useSession } from "../lib/session";
import { showErrorAlert } from "../lib/ui/alerts";
import { colors, shadows, borderRadius, spacing } from "../lib/ui/theme";
import { VALIDATION, MESSAGES } from "../lib/constants";

export default function SignIn() {
  const { signIn } = useSession();
  const router = useRouter();

  // Form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Validates credentials and attempts to sign in
   * Redirects to main app on success
   */
  async function handleSignIn() {
    // Validate input lengths
    if (
      username.trim().length < VALIDATION.MIN_USERNAME_LENGTH ||
      password.trim().length < VALIDATION.MIN_PASSWORD_LENGTH
    ) {
      setError(MESSAGES.INVALID_CREDENTIALS);
      showErrorAlert(MESSAGES.INVALID_CREDENTIALS, "Invalid input");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Attempt sign in
      await signIn({ username, password });
      // Navigate to main app on success
      router.replace("/(app)");
    } catch (e) {
      // Show error from API
      setError((e as Error).message);
      showErrorAlert((e as Error).message, "Sign in failed");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd]}
      style={styles.container}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>
          </View>

          <BlurView intensity={20} style={styles.glassCard}>
            <View style={styles.formContainer}>
              <TextInput
                value={username}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="Username"
                placeholderTextColor={colors.gray[300]}
                onChangeText={setUsername}
                style={styles.input}
              />
              <TextInput
                value={password}
                placeholder="Password"
                placeholderTextColor={colors.gray[300]}
                secureTextEntry
                onChangeText={setPassword}
                style={styles.input}
              />

              {error ? (
                <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <Pressable
                onPress={handleSignIn}
                disabled={isLoading}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                {isLoading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.primaryButtonText}>Sign In</Text>
                )}
              </Pressable>

              <Pressable
                onPress={() => router.push("/create-account")}
                disabled={isLoading}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryButtonText}>Create Account</Text>
              </Pressable>
            </View>
          </BlurView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
  },
  header: {
    marginBottom: spacing.xxl,
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: colors.white,
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 18,
    color: colors.white,
    opacity: 0.9,
  },
  glassCard: {
    borderRadius: borderRadius.xl,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.lg,
  },
  formContainer: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  input: {
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    fontSize: 16,
    color: colors.white,
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderWidth: 1,
    borderColor: colors.dangerLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  errorText: {
    color: colors.white,
    fontSize: 14,
    textAlign: "center",
  },
  primaryButton: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: "center",
    marginTop: spacing.sm,
    ...shadows.md,
  },
  primaryButtonText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: colors.glassLight,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 16,
  },
  buttonPressed: {
    opacity: 0.7,
  },
});


