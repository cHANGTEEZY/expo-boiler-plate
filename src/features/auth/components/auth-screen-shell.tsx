import type { ReactNode } from "react";
import { ScrollView } from "react-native";

import KeyboardAvoidingWrapper from "@/components/layouts/KeyboardAvoidingWrapper";

export default function AuthScreenShell({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingWrapper>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, padding: 20 }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingWrapper>
  );
}
