import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useSession } from "../lib/session";
import { showErrorAlert } from "../lib/ui/alerts";
import { isHttpUrl } from "../lib/utils/url";
import { colors, shadows, borderRadius, spacing } from "../lib/ui/theme";

export default function CreateAccount() {
  const { register } = useSession();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister() {
    if (username.trim().length < 3 || password.trim().length < 3) {
      setError("Enter a valid username and password (min 3 chars)");
      showErrorAlert("Enter a valid username and password (min 3 chars)", "Invalid input");
      return;
    }
    const imageTrimmed = image.trim();
    if (imageTrimmed && !isHttpUrl(imageTrimmed)) {
      const msg = "Image must be a public URL (http/https). Local files are not supported.";
      setError(msg);
      showErrorAlert(msg, "Invalid image URL");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await register({ username, password, image: imageTrimmed || undefined });
      router.replace("/(app)");
    } catch (e) {
      setError((e as Error).message);
      showErrorAlert((e as Error).message, "Sign up failed");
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
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Join us today</Text>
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
                <TextInput
                  value={image}
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholder="Profile Image URL (optional)"
                  placeholderTextColor={colors.gray[300]}
                  onChangeText={setImage}
                  style={styles.input}
                />

                {error ? (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : null}

                <Pressable
                  onPress={handleRegister}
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
                    <Text style={styles.primaryButtonText}>Create Account</Text>
                  )}
                </Pressable>

                <Pressable
                  onPress={() => router.back()}
                  disabled={isLoading}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.buttonPressed,
                  ]}
                  accessibilityRole="button"
                >
                  <Text style={styles.secondaryButtonText}>Back to Sign In</Text>
                </Pressable>
              </View>
            </BlurView>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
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


