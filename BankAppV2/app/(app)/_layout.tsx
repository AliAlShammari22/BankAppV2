/**
 * App Layout with Tab Navigation
 *
 * Provides bottom tab navigation for authenticated users
 * Features:
 * - Modern glassy tab bar design
 * - Purple/lavender color scheme
 * - Smooth animations and transitions
 * - Auto-redirect to sign-in when not authenticated
 */

import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, useRouter } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
import { useSession } from "../../lib/session";
import { colors, shadows } from "../../lib/ui/theme";

export default function AppLayout() {
  const { isAuthenticated } = useSession();
  const router = useRouter();

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (!isAuthenticated) router.replace("/sign-in");
  }, [isAuthenticated, router]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // Active tab color - primary purple
        tabBarActiveTintColor: colors.primary,
        // Inactive tab color - muted purple
        tabBarInactiveTintColor: colors.gray[400],
        // Modern tab bar styling
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.outline,
          paddingBottom: Platform.OS === "ios" ? 20 : 8,
          paddingTop: 0,
          height: Platform.OS === "ios" ? 85 : 65,
          ...shadows.md,
        },
        // Label styling
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },
        // Icon styling
        tabBarIconStyle: {
          marginTop: 4,
        },
        // Active background indicator
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          title: "Users",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "people" : "people-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "person-circle" : "person-circle-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}


