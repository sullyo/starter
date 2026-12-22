import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your account.",
  robots: { index: false }
};

export default function SignInPage() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.NEXT_PUBLIC_CONVEX_URL ? (
        <SignIn />
      ) : (
        <p className="text-muted-foreground">Sign-in is not connected yet.</p>
      )}
    </main>
  );
}
