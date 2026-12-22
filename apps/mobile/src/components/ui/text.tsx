import { Text as NativeText, type TextProps as NativeTextProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export type TextProps = NativeTextProps & {
  variant?: "largeTitle" | "title" | "headline" | "body" | "label" | "caption";
  tone?: "foreground" | "muted" | "onPrimary" | "destructive";
};

export function Text({ variant = "body", tone = "foreground", style, ...props }: TextProps) {
  const variantStyles = styles.useVariants({ variant, tone });
  return <NativeText {...props} style={[variantStyles.text, style]} />;
}

const styles = StyleSheet.create((theme) => ({
  text: {
    variants: {
      variant: {
        largeTitle: theme.type.largeTitle,
        title: theme.type.title,
        headline: theme.type.headline,
        body: theme.type.body,
        label: theme.type.label,
        caption: theme.type.caption
      },
      tone: {
        foreground: { color: theme.colors.foreground },
        muted: { color: theme.colors.mutedForeground },
        onPrimary: { color: theme.colors.primaryForeground },
        destructive: { color: theme.colors.destructive }
      }
    }
  }
}));
