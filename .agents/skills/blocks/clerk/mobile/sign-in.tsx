import * as AppleAuthentication from "expo-apple-authentication";
import Constants from "expo-constants";
import { useState } from "react";
import { Platform, View } from "react-native";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { Button, FormScreen, Text, TextField } from "@/components/ui";

import { useSignInMethods } from "./use-sign-in-methods";

const CODE_LENGTH = 6;

type Method = "apple" | "google" | "email";

export function SignInScreen() {
  const methods = useSignInMethods();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [busy, setBusy] = useState<Method | null>(null);
  const [error, setError] = useState<string>();

  const run = async ({ method, task }: { method: Method; task: () => Promise<void> }) => {
    if (busy) return;
    setBusy(method);
    setError(undefined);
    try {
      await task();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Something went wrong. Try again.");
    } finally {
      setBusy(null);
    }
  };

  const send = () => {
    const address = email.trim();
    if (!address) return;
    void run({
      method: "email",
      task: async () => {
        await methods.sendCode(address);
        setSentTo(address);
      }
    });
  };

  const verify = (value: string) => {
    if (value.length < CODE_LENGTH) return;
    void run({ method: "email", task: () => methods.verifyCode(value) });
  };

  if (sentTo) {
    return (
      <FormScreen>
        <Text variant="title" accessibilityRole="header">
          Check your email
        </Text>
        <Text tone="muted">We sent a code to {sentTo}.</Text>
        <TextField
          key="code"
          label="Code"
          value={code}
          onChangeText={(value) => {
            setCode(value);
            verify(value);
          }}
          error={error}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={CODE_LENGTH}
          autoFocus
        />
        <Button size="lg" loading={busy === "email"} onPress={() => verify(code)}>
          Continue
        </Button>
        <Button
          variant="ghost"
          onPress={() => {
            setSentTo(null);
            setCode("");
            setError(undefined);
          }}
        >
          Use a different email
        </Button>
      </FormScreen>
    );
  }

  return (
    <FormScreen>
      <Text variant="title" accessibilityRole="header">
        Sign in to {Constants.expoConfig?.name}
      </Text>
      {Platform.OS === "ios" ? (
        <AppleAuthentication.AppleAuthenticationButton
          buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
          buttonStyle={
            UnistylesRuntime.themeName === "dark"
              ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
              : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
          }
          cornerRadius={26}
          style={styles.apple}
          onPress={() => void run({ method: "apple", task: methods.withApple })}
        />
      ) : null}
      <Button
        size="lg"
        variant="secondary"
        loading={busy === "google"}
        onPress={() => void run({ method: "google", task: methods.withGoogle })}
      >
        Continue with Google
      </Button>
      <TextField
        key="email"
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={error}
        keyboardType="email-address"
        textContentType="emailAddress"
        autoComplete="email"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="go"
        onSubmitEditing={send}
      />
      <Button size="lg" loading={busy === "email"} onPress={send}>
        Email me a code
      </Button>
      <View nativeID="clerk-captcha" />
    </FormScreen>
  );
}

const styles = StyleSheet.create({ apple: { height: 52 } });
