import { isClerkAPIResponseError, useSignIn, useSignUp } from "@clerk/expo";
import { useSignInWithApple } from "@clerk/expo/apple";
import { useSSO } from "@clerk/expo/experimental";
import { useState } from "react";

type Failure = { message: string; longMessage?: string } | null;

const stopOn = (error: Failure) => {
  if (error) throw new Error(error.longMessage ?? error.message);
};

const isNewEmail = (error: unknown) =>
  isClerkAPIResponseError(error) &&
  error.errors.some((item) => item.code === "form_identifier_not_found");

export function useSignInMethods() {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const { startSSOFlow } = useSSO();
  const { startAppleAuthenticationFlow } = useSignInWithApple();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");

  return {
    withApple: async () => {
      const { createdSessionId, setActive } = await startAppleAuthenticationFlow();
      if (createdSessionId && setActive) await setActive({ session: createdSessionId });
    },
    withGoogle: async () => {
      await startSSOFlow({ strategy: "oauth_google" });
    },
    sendCode: async (email: string) => {
      const { error } = await signIn.create({ identifier: email });
      if (error && isNewEmail(error)) {
        stopOn((await signUp.create({ emailAddress: email })).error);
        stopOn((await signUp.verifications.sendEmailCode()).error);
        setMode("signUp");
        return;
      }
      stopOn(error);
      stopOn((await signIn.emailCode.sendCode()).error);
      setMode("signIn");
    },
    verifyCode: async (code: string) => {
      if (mode === "signUp") {
        stopOn((await signUp.verifications.verifyEmailCode({ code })).error);
        if (signUp.status !== "complete") throw new Error("That did not work. Try again.");
        stopOn((await signUp.finalize()).error);
        return;
      }
      stopOn((await signIn.emailCode.verifyCode({ code })).error);
      if (signIn.status !== "complete") throw new Error("That did not work. Try again.");
      stopOn((await signIn.finalize()).error);
    }
  };
}
