import type { Stack } from "expo-router";
import type { ComponentProps } from "react";

export const tabStackOptions: ComponentProps<typeof Stack>["screenOptions"] = {
  headerLargeTitleEnabled: true,
  headerLargeTitleShadowVisible: false,
  headerShadowVisible: false,
  headerBackButtonDisplayMode: "minimal"
};
