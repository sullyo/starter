import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Icon } from "./icon";
import { Text } from "./text";

export function ListRow({
  title,
  value,
  onPress,
  tone = "foreground"
}: {
  title: string;
  value?: string;
  onPress?: () => void;
  tone?: "foreground" | "destructive";
}) {
  const { theme } = useUnistyles();
  return (
    <Pressable
      accessible
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      android_ripple={{ color: theme.colors.accent }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text tone={tone} style={styles.title}>
        {title}
      </Text>
      {value ? <Text tone="muted">{value}</Text> : null}
      {onPress && tone === "foreground" ? (
        <Icon
          name={{ ios: "chevron.right", android: "chevron_right" }}
          size={14}
          color={theme.colors.mutedForeground}
        />
      ) : null}
    </Pressable>
  );
}

export function ListGroup({ children }: { children: ReactNode }) {
  return <View style={styles.group}>{children}</View>;
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space(3),
    minHeight: 52,
    paddingHorizontal: theme.space(4),
    paddingVertical: theme.space(3)
  },
  pressed: { backgroundColor: theme.colors.accent },
  title: { flex: 1 },
  group: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.card,
    borderCurve: "continuous",
    overflow: "hidden"
  }
}));
