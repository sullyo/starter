export const lightColors = {
  background: "#ffffff",
  foreground: "#0a0a0a",
  card: "#f5f5f5",
  primary: "#171717",
  primaryForeground: "#fafafa",
  secondary: "#f5f5f5",
  secondaryForeground: "#171717",
  mutedForeground: "#737373",
  accent: "#e5e5e5",
  destructive: "#e7000b",
  border: "#e5e5e5"
};

export const darkColors: typeof lightColors = {
  background: "#0a0a0a",
  foreground: "#fafafa",
  card: "#171717",
  primary: "#e5e5e5",
  primaryForeground: "#171717",
  secondary: "#262626",
  secondaryForeground: "#fafafa",
  mutedForeground: "#a1a1a1",
  accent: "#262626",
  destructive: "#ff6467",
  border: "rgba(255,255,255,0.1)"
};

export const radius = { sm: 6, md: 8, lg: 10, card: 16, full: 999 };

export const space = (units: number) => units * 4;

export const type = {
  largeTitle: { fontSize: 34, lineHeight: 40, fontWeight: "700", letterSpacing: -0.6 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: "700", letterSpacing: -0.3 },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: "600", letterSpacing: -0.2 },
  body: { fontSize: 16, lineHeight: 22, fontWeight: "400" },
  label: { fontSize: 16, lineHeight: 20, fontWeight: "600" },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: "400" }
} as const;
