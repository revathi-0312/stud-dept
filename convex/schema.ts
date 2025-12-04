import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  departments: defineTable({
    name: v.string(),
    hod: v.string(),
  }),
  students: defineTable({
    name: v.string(),
    age: v.number(),
    departmentId: v.id("departments"),
  }),
});
