import { TextInput, View, type TextInputProps } from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Text } from "./text";

export function TextField({
  label,
  error,
  ...props
}: Omit<TextInputProps, "style" | "placeholderTextColor"> & { label: string; error?: string }) {
  const { theme } = useUnistyles();
  return (
    <View style={styles.root}>
      <Text variant="caption" tone="muted">
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        clearButtonMode="while-editing"
        selectionColor={theme.colors.primary}
        {...props}
        placeholderTextColor={theme.colors.mutedForeground}
        style={[styles.input, error ? styles.invalid : null]}
      />
      {error ? (
        <Text variant="caption" tone="destructive" accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: { gap: theme.space(1.5) },
  input: {
    minHeight: 50,
    paddingHorizontal: theme.space(4),
    borderRadius: theme.radius.lg,
    borderCurve: "continuous",
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: theme.colors.secondary,
    color: theme.colors.foreground,
    fontSize: theme.type.body.fontSize
  },
  invalid: { borderColor: theme.colors.destructive }
}));
