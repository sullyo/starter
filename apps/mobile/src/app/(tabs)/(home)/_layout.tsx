import Constants from "expo-constants";
import { Stack } from "expo-router";

import { tabStackOptions } from "@/theme/navigation";

export default function HomeLayout() {
  return (
    <Stack screenOptions={tabStackOptions}>
      <Stack.Screen name="index" options={{ title: Constants.expoConfig?.name }} />
    </Stack>
  );
}
