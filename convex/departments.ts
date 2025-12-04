import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Add Department
export const addDepartment = mutation({
  args: {
    name: v.string(),
    hod: v.string(),
  },
  async handler(ctx, args) {
    return await ctx.db.insert("departments", {
      name: args.name,
      hod: args.hod,
    });
  },
});

// Get Departments
export const getDepartments = query({
  args: {},
  async handler(ctx) {
    return await ctx.db.query("departments").collect();
  },
});
