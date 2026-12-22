import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { signInReady } from "@/data/convex-provider";
import { useSessionStatus } from "@/data/session";

void SplashScreen.preventAutoHideAsync();

function Screens({ signedIn }: { signedIn: boolean }) {
  useEffect(() => {
    void SplashScreen.hideAsync();
  }, []);

  return (
    <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Screen name="+not-found" options={{ title: "Not found" }} />
    </Stack>
  );
}

function ScreensWithSession() {
  const status = useSessionStatus();
  if (status === "loading") return null;
  return <Screens signedIn={status === "signedIn"} />;
}

export function Navigator() {
  return signInReady ? <ScreensWithSession /> : <Screens signedIn />;
}
