import { cn } from "heroui-native";
import { Platform, ScrollView, View, type ViewStyle } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { useScreenBackgroundColor } from "@/hooks/use-navigation-theme";

type ScreenProps = {
  children: React.ReactNode;
  className?: string;
  scroll?: boolean;
  contentContainerClassName?: string;
  contentContainerStyle?: ViewStyle;
  edges?: ("top" | "bottom" | "left" | "right")[];
  bleedTop?: boolean;
  testID?: string;
};

const Screen = ({
  children,
  className,
  scroll = false,
  contentContainerClassName,
  contentContainerStyle,
  edges,
  bleedTop = false,
  testID,
}: ScreenProps) => {
  const { top } = useSafeAreaInsets();
  const backgroundColor = useScreenBackgroundColor();
  const isWeb = Platform.OS === "web";

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor }}
      edges={isWeb ? [] : edges}
      testID={testID}
      collapsable={false}
    >
      <View
        collapsable={false}
        className={cn(
          "flex-1 bg-background",
          isWeb && "screen-safe-web",
          isWeb && bleedTop && "screen-safe-web-bleed-top",
          className,
        )}
        style={{
          flex: 1,
          paddingTop: isWeb || bleedTop ? 0 : top,
          backgroundColor,
        }}
      >
        {scroll ? (
          <ScrollView
            className="flex-1"
            style={{ flex: 1 }}
            contentContainerClassName={cn(
              "flex-grow",
              contentContainerClassName,
            )}
            contentContainerStyle={[{ flexGrow: 1 }, contentContainerStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </View>
    </SafeAreaView>
  );
};

export default Screen;
