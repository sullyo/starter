"use client";

import { api } from "@workspace/backend/api";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { useMutation } from "convex/react";
import { usePathname } from "next/navigation";
import * as React from "react";
import { backendReady } from "@/components/convex-provider";

export function LeadForm() {
  if (!backendReady) {
    return (
      <p className="text-sm text-muted-foreground">
        The database is not connected yet. Ask Claude to run the setup skill.
      </p>
    );
  }
  return <ConnectedLeadForm />;
}

function ConnectedLeadForm() {
  const submitLead = useMutation(api.leads.submit);
  const source = usePathname();
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = React.useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "");
    setState("sending");
    setError("");
    try {
      await submitLead({
        name: text("name"),
        email: text("email"),
        company: text("company"),
        message: text("message"),
        website: text("website"),
        source
      });
      form.reset();
      setState("sent");
    } catch {
      setError("That did not send. Check your details and try again.");
      setState("idle");
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <Input name="name" required maxLength={120} placeholder="Name" autoComplete="name" />
      <Input
        name="email"
        type="email"
        required
        maxLength={254}
        placeholder="Work email"
        autoComplete="email"
      />
      <Input name="company" maxLength={160} placeholder="Company" autoComplete="organization" />
      <Textarea
        name="message"
        required
        maxLength={4000}
        rows={4}
        placeholder="What do you need?"
      />
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />
      <Button type="submit" disabled={state === "sending"} className="self-start">
        {state === "sending" ? "Sending" : "Get in touch"}
      </Button>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {state === "sent" ? "Thanks, we will be in touch soon." : error}
      </p>
    </form>
  );
}
