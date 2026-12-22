import type { SymbolViewProps } from "expo-symbols";
import { View } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Button } from "./button";
import { Icon } from "./icon";
import { Text } from "./text";

export function EmptyState({
  icon,
  title,
  description,
  action
}: {
  icon: SymbolViewProps["name"];
  title: string;
  description?: string;
  action?: { label: string; onPress: () => void };
}) {
  const { theme } = useUnistyles();
  return (
    <View style={styles.root}>
      <Icon name={icon} size={40} color={theme.colors.mutedForeground} />
      <Text variant="headline" accessibilityRole="header" style={styles.centered}>
        {title}
      </Text>
      {description ? (
        <Text tone="muted" style={styles.centered}>
          {description}
        </Text>
      ) : null}
      {action ? <Button onPress={action.onPress}>{action.label}</Button> : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    alignItems: "center",
    gap: theme.space(3),
    paddingHorizontal: theme.space(4),
    paddingVertical: theme.space(20)
  },
  centered: { textAlign: "center" }
}));
