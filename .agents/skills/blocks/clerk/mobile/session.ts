import { useAuth } from "@clerk/expo";
import { useConvexAuth } from "convex/react";
import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { AppState } from "react-native";

const RETRY_MS = 3000;

let attempt = 0;
const listeners = new Set<() => void>();
const currentAttempt = () => attempt;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const reconnect = () => {
  attempt += 1;
  for (const listener of listeners) listener();
};

export function useClerkForConvex() {
  const { isLoaded, isSignedIn, getToken, sessionId, sessionClaims } = useAuth();
  const retry = useSyncExternalStore(subscribe, currentAttempt, currentAttempt);
  const latestGetToken = useRef(getToken);
  const template = sessionClaims?.aud === "convex" ? undefined : "convex";

  useEffect(() => {
    latestGetToken.current = getToken;
  }, [getToken]);

  const fetchAccessToken = useCallback(
    async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
      try {
        return await latestGetToken.current({ template, skipCache: forceRefreshToken });
      } catch {
        return null;
      }
    },
    [template, sessionId, retry]
  );

  return useMemo(
    () => ({ isLoading: !isLoaded, isAuthenticated: isSignedIn ?? false, fetchAccessToken }),
    [isLoaded, isSignedIn, fetchAccessToken]
  );
}

export function useSessionStatus(): "loading" | "signedIn" | "signedOut" {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const { isLoaded, isSignedIn } = useAuth();
  const stranded = !isLoading && !isAuthenticated && isSignedIn === true;

  useEffect(() => {
    if (!stranded) return;
    const timer = setInterval(reconnect, RETRY_MS);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") reconnect();
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [stranded]);

  if (!isLoaded || isLoading || stranded) return "loading";
  return isAuthenticated ? "signedIn" : "signedOut";
}
