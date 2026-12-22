import type { ReactNode } from "react";
import { ScrollView, type ScrollViewProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export function Screen({ children, ...props }: ScrollViewProps & { children: ReactNode }) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      {...props}
      style={[styles.screen, props.style]}
      contentContainerStyle={[styles.content, props.contentContainerStyle]}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.space(5), gap: theme.space(4) }
}));
