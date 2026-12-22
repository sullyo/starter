import { EmptyState, Screen } from "@/components/ui";

export function HomeScreen() {
  return (
    <Screen>
      <EmptyState
        icon={{ ios: "sparkles", android: "auto_awesome" }}
        title="Nothing here yet"
        description="Tell Claude what the app should do and it will replace this screen with the real one."
      />
    </Screen>
  );
}
