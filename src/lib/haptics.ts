import * as Haptics from "expo-haptics";
import type { ToastShowConfig } from "heroui-native/toast";
import { Platform } from "react-native";

export type HapticConfig =
  | { type: "selection" }
  | { type: "impact"; style?: Haptics.ImpactFeedbackStyle }
  | { type: "notification"; style?: Haptics.NotificationFeedbackType }
  | { type: "custom"; action: () => Promise<void> | void }
  | { type: "none" };

const DEFAULT_HAPTIC: HapticConfig = {
  type: "impact",
  style: Haptics.ImpactFeedbackStyle.Medium,
};

let hapticsUnavailableWarned = false;

function isHapticsUnavailableError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /not available|native module|linked/i.test(message);
}

export async function runHaptic(
  config: HapticConfig = DEFAULT_HAPTIC,
): Promise<void> {
  if (Platform.OS === "web") return;

  try {
    switch (config.type) {
      case "selection": {
        await Haptics.selectionAsync();
        return;
      }
      case "impact": {
        await Haptics.impactAsync(
          config.style ?? Haptics.ImpactFeedbackStyle.Medium,
        );
        return;
      }
      case "notification": {
        const style = config.style ?? Haptics.NotificationFeedbackType.Success;
        if (
          Platform.OS === "android" &&
          Platform.Version >= 30 &&
          style !== Haptics.NotificationFeedbackType.Warning
        ) {
          await Haptics.performAndroidHapticsAsync(
            style === Haptics.NotificationFeedbackType.Success
              ? Haptics.AndroidHaptics.Confirm
              : Haptics.AndroidHaptics.Reject,
          );
        } else {
          await Haptics.notificationAsync(style);
        }
        return;
      }
      case "custom": {
        await config.action();
        return;
      }
      case "none":
      default: {
        return;
      }
    }
  } catch (error) {
    if (isHapticsUnavailableError(error)) {
      if (__DEV__ && !hapticsUnavailableWarned) {
        hapticsUnavailableWarned = true;
        console.warn("[haptics] Native feedback is unavailable on this device.");
      }
      return;
    }
    throw error;
  }
}

type ShowToast = (config: ToastShowConfig) => void;
let showToast: ShowToast | undefined;

// HeroUI exposes its toast manager through React. Bind it once for plain function callers.
export function bindHapticsToast(show: ShowToast) {
  showToast = show;
  return () => {
    if (showToast === show) showToast = undefined;
  };
}

function play(config: HapticConfig) {
  void runHaptic(config).catch((error) => {
    if (__DEV__) console.warn("[haptics]", error);
  });
}

export const haptics = {
  success(label = "Success", description?: string) {
    play({ type: "notification", style: Haptics.NotificationFeedbackType.Success });
    showToast?.({ variant: "success", label, description, duration: 2500 });
  },

  error(label = "Something went wrong", description?: string) {
    play({ type: "notification", style: Haptics.NotificationFeedbackType.Error });
    showToast?.({ variant: "danger", label, description, duration: 4000 });
  },

  info(label = "Information", description?: string) {
    play({ type: "selection" });
    showToast?.({ variant: "default", label, description, duration: 2500 });
  },

  selection() {
    play({ type: "selection" });
  },
};
