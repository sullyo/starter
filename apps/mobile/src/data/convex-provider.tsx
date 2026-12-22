import { ConvexProvider, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

const url = process.env.EXPO_PUBLIC_CONVEX_URL;
const client = url ? new ConvexReactClient(url, { unsavedChangesWarning: false }) : null;

export const backendReady = client !== null;

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!client) return children;
  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
