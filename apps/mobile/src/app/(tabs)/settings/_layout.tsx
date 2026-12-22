import { Stack } from "expo-router";

import { tabStackOptions } from "@/theme/navigation";

export default function SettingsLayout() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: "Settings" }} />
    </Stack>
  );
}
