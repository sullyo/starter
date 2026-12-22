import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { ConvexProvider, ConvexProviderWithAuth, ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

import { useClerkForConvex } from "./session";

const url = process.env.EXPO_PUBLIC_CONVEX_URL;
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
const client = url ? new ConvexReactClient(url, { unsavedChangesWarning: false }) : null;

export const backendReady = client !== null;
export const signInReady = client !== null && Boolean(publishableKey);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!client) return children;
  if (!publishableKey) return <ConvexProvider client={client}>{children}</ConvexProvider>;
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ConvexProviderWithAuth client={client} useAuth={useClerkForConvex}>
        {children}
      </ConvexProviderWithAuth>
    </ClerkProvider>
  );
}
