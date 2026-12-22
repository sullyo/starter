import { ConvexError } from "convex/values";

import type { MutationCtx, QueryCtx } from "./_generated/server";

export async function requireUser(ctx: QueryCtx | MutationCtx) {
  const user = await ctx.auth.getUserIdentity();
  if (!user) throw new ConvexError("Sign in first.");
  return user;
}

export async function requireOwner(ctx: QueryCtx | MutationCtx) {
  const user = await requireUser(ctx);
  const owners = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  if (!user.email || !user.emailVerified || !owners.includes(user.email.toLowerCase())) {
    throw new ConvexError("This account cannot open the admin area.");
  }
  return user;
}
