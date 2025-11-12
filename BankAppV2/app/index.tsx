import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";
import { useSession } from "../lib/session";

export default function Index() {
  const router = useRouter();
  const { isAuthenticated } = useSession();

  useEffect(() => {
    if (isAuthenticated) router.replace("/(app)");
    else router.replace("/sign-in");
  }, [isAuthenticated, router]);

  return (
    <View style={{ flex: 1 }} />
  );
}
