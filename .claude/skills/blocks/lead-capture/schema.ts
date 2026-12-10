import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const leadStatus = v.union(
  v.literal("new"),
  v.literal("contacted"),
  v.literal("won"),
  v.literal("lost")
);

export default defineSchema({
  leads: defineTable({
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    message: v.string(),
    source: v.optional(v.string()),
    status: leadStatus
  })
    .index("by_email", ["email"])
    .index("by_status", ["status"])
});
