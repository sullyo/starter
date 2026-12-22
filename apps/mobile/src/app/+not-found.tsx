import { useRouter } from "expo-router";

import { Button, Screen, Text } from "@/components/ui";

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Text>This page does not exist.</Text>
      <Button onPress={() => router.replace("/")}>Go home</Button>
    </Screen>
  );
}
