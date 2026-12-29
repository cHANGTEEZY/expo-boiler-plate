import Login01Icon from "@hugeicons/core-free-icons/Login01Icon";
import Logout01Icon from "@hugeicons/core-free-icons/Logout01Icon";
import PaintBrush01Icon from "@hugeicons/core-free-icons/PaintBrush01Icon";
import { router } from "expo-router";
import { Alert, ScrollView, Text, View } from "react-native";
import { useUniwind } from "uniwind";

import { Avatar } from "heroui-native/avatar";
import { authClient, useSession } from "@/lib/auth-client";
import { haptics } from "@/lib/haptics";
import { useTrips } from "@/features/home/trips";

import { SettingsRow } from "./components/settings-row";
import { SettingsSection } from "./components/settings-section";
import { getAppearanceLabel, resolveAppearancePreference } from "./lib/appearance";

export default function Settings() {
  const { data: session } = useSession();
  const { theme, hasAdaptiveThemes } = useUniwind();
  const { saved, trips } = useTrips();
  const appearance = resolveAppearancePreference(theme, hasAdaptiveThemes);

  function signOut() {
    Alert.alert("Sign out?", "You can keep exploring as a guest.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign out",
        style: "destructive",
        onPress: async () => {
          try {
            const result = await authClient.signOut();
            if (result.error) throw result.error;
            haptics.success("Signed out");
          } catch {
            haptics.error("Couldn’t sign out", "Check your connection and try again.");
          }
        },
      },
    ]);
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 20, gap: 24 }}
    >
      <View className="flex-row items-center gap-4">
        <Avatar size="lg" className="size-20 bg-accent">
          <Avatar.Fallback classNames={{ text: "text-2xl font-bold text-accent-foreground" }}>
            {session?.user.name?.trim().slice(0, 1).toUpperCase() || "G"}
          </Avatar.Fallback>
        </Avatar>
        <View className="flex-1 gap-1">
          <Text className="text-2xl font-semibold text-foreground">
            {session?.user.name || "Guest"}
          </Text>
          <Text className="text-muted">{session?.user.email || "Exploring with Roam"}</Text>
          <Text className="text-muted">
            {saved.length} saved · {trips.length} planned
          </Text>
        </View>
      </View>
      <SettingsSection>
        <SettingsRow
          title="Appearance"
          description={getAppearanceLabel(appearance)}
          icon={PaintBrush01Icon}
          iconBackground="#7361BA"
          onPress={() => router.push("/settings/appearance")}
        />
        <SettingsRow
          title={session ? "Sign out" : "Sign in"}
          icon={session ? Logout01Icon : Login01Icon}
          iconBackground="#D91F50"
          onPress={session ? signOut : () => router.push("/sign-in")}
        />
      </SettingsSection>
      <Text className="text-sm leading-5 text-muted">
        Roam is a demo. Saved stays and trips last for this session. Planning a trip does not make a
        reservation.
      </Text>
    </ScrollView>
  );
}
