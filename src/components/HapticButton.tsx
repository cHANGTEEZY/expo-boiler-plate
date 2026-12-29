import { useCallback } from "react";
import {
  GestureResponderEvent,
  Pressable,
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  ViewStyle,
} from "react-native";

import { runHaptic, type HapticConfig } from "@/lib/haptics";

export { runHaptic, type HapticConfig } from "@/lib/haptics";

export type HapticTrigger = "onPressIn" | "onPress" | "onLongPress" | "manual";

export type HapticPressableProps = Omit<PressableProps, "style"> & {
  haptic?: HapticConfig;
  hapticTrigger?: HapticTrigger;
  hapticsEnabled?: boolean;
  triggerWhenDisabled?: boolean;
  onHapticError?: (error: unknown) => void;
  shouldTriggerHaptic?: (event: GestureResponderEvent) => boolean;
  style?:
    | StyleProp<ViewStyle>
    | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>);
};

export default function HapticPressable({
  haptic,
  hapticTrigger = "onPressIn",
  hapticsEnabled = true,
  triggerWhenDisabled = false,
  onHapticError,
  shouldTriggerHaptic,
  disabled,
  onPress,
  onPressIn,
  onLongPress,
  style,
  ...rest
}: HapticPressableProps) {
  const fireHaptic = useCallback(
    (event: GestureResponderEvent) => {
      if (!hapticsEnabled) return;
      if (disabled && !triggerWhenDisabled) return;
      if (shouldTriggerHaptic && !shouldTriggerHaptic(event)) return;

      void runHaptic(haptic).catch((error) => {
        onHapticError?.(error);
        if (__DEV__) {
          console.warn("[haptics]", error);
        }
      });
    },
    [
      disabled,
      haptic,
      hapticsEnabled,
      onHapticError,
      shouldTriggerHaptic,
      triggerWhenDisabled,
    ],
  );

  const handlePressIn = useCallback(
    (event: GestureResponderEvent) => {
      if (hapticTrigger === "onPressIn") {
        fireHaptic(event);
      }
      onPressIn?.(event);
    },
    [fireHaptic, hapticTrigger, onPressIn],
  );

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      if (hapticTrigger === "onPress") {
        fireHaptic(event);
      }
      onPress?.(event);
    },
    [fireHaptic, hapticTrigger, onPress],
  );

  const handleLongPress = useCallback(
    (event: GestureResponderEvent) => {
      if (hapticTrigger === "onLongPress") {
        fireHaptic(event);
      }
      onLongPress?.(event);
    },
    [fireHaptic, hapticTrigger, onLongPress],
  );

  return (
    <Pressable
      {...rest}
      disabled={disabled}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onLongPress={handleLongPress}
      style={style}
    />
  );
}
