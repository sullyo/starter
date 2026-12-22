import Constants from "expo-constants";

import { ListGroup, ListRow, Screen } from "@/components/ui";
import { backendReady } from "@/data/convex-provider";

export function SettingsScreen() {
  return (
    <Screen>
      <ListGroup>
        <ListRow title="Database" value={backendReady ? "Connected" : "Not connected"} />
        <ListRow title="Version" value={Constants.expoConfig?.version} />
      </ListGroup>
    </Screen>
  );
}
