"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import * as React from "react";

const url = process.env.NEXT_PUBLIC_CONVEX_URL;
const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const client = url ? new ConvexReactClient(url) : null;

export const backendReady = client !== null;
export const signInReady = client !== null && Boolean(publishableKey);

export function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  if (!client) return children;
  if (!publishableKey) return <ConvexProvider client={client}>{children}</ConvexProvider>;
  return (
    <ClerkProvider publishableKey={publishableKey}>
      <ConvexProviderWithClerk client={client} useAuth={useAuth}>
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
