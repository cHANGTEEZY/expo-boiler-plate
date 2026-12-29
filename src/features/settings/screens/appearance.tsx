import { ScrollView, Text } from "react-native";

import CycleTheme from "../components/cycle-theme";

export default function Appearance() {
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 20 }}>
      <Text className="text-base text-muted">Choose a theme or follow your device settings.</Text>
      <CycleTheme />
    </ScrollView>
  );
}
