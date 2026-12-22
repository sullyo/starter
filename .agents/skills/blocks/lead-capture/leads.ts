import { v } from "convex/values";
import { internalMutation, internalQuery, mutation } from "./_generated/server";
import { leadStatus } from "./schema";

const limits = { name: 120, email: 254, company: 160, message: 4000, source: 300 };
const repeatWindowMs = 60_000;

export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    message: v.string(),
    source: v.optional(v.string()),
    website: v.optional(v.string())
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (args.website) return null;

    const name = args.name.trim();
    const email = args.email.trim().toLowerCase();
    const company = args.company?.trim() || undefined;
    const message = args.message.trim();
    const source = args.source?.slice(0, limits.source);

    if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      throw new Error("Please fill in your name, a valid email and a message.");
    }
    if (
      name.length > limits.name ||
      email.length > limits.email ||
      message.length > limits.message ||
      (company?.length ?? 0) > limits.company
    ) {
      throw new Error("That message is too long.");
    }

    const latest = await ctx.db
      .query("leads")
      .withIndex("by_email", (q) => q.eq("email", email))
      .order("desc")
      .first();
    if (latest && Date.now() - latest._creationTime < repeatWindowMs) return null;

    await ctx.db.insert("leads", { name, email, company, message, source, status: "new" });
    return null;
  }
});

export const recent = internalQuery({
  args: { status: v.optional(leadStatus), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = Math.min(args.limit ?? 50, 200);
    const { status } = args;
    if (status) {
      return await ctx.db
        .query("leads")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .take(limit);
    }
    return await ctx.db.query("leads").order("desc").take(limit);
  }
});

export const setStatus = internalMutation({
  args: { id: v.id("leads"), status: leadStatus },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
    return null;
  }
});
