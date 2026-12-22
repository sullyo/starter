import * as Haptics from "expo-haptics";
import { ActivityIndicator, Pressable, type StyleProp, type ViewStyle } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text, type TextProps } from "./text";

type Variant = "primary" | "secondary" | "ghost" | "destructive";

const tones: Record<Variant, TextProps["tone"]> = {
  primary: "onPrimary",
  secondary: "foreground",
  ghost: "foreground",
  destructive: "destructive"
};

export function Button({
  children,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  haptic = false,
  style
}: {
  children: string;
  onPress: () => void;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { theme } = useUnistyles();
  const variantStyles = styles.useVariants({ variant, size, disabled });
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={children}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      hitSlop={size === "sm" ? 4 : 0}
      onPress={() => {
        if (haptic) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [variantStyles.button, pressed && styles.pressed, style]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? theme.colors.primaryForeground : theme.colors.foreground}
        />
      ) : (
        <Text variant="label" tone={tones[variant]} numberOfLines={1}>
          {children}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.full,
    variants: {
      variant: {
        primary: { backgroundColor: theme.colors.primary },
        secondary: { backgroundColor: theme.colors.secondary },
        ghost: {},
        destructive: {}
      },
      size: {
        sm: { minHeight: 36, paddingHorizontal: theme.space(3.5) },
        md: { minHeight: 44, paddingHorizontal: theme.space(4.5) },
        lg: { minHeight: 52, paddingHorizontal: theme.space(6) }
      },
      disabled: {
        true: { opacity: 0.45 }
      }
    }
  },
  pressed: { opacity: 0.75 }
}));
