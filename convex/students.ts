import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const addStudent = mutation({
  args: {
    name: v.string(),
    age: v.number(),
    departmentId: v.id("departments"),
  },
  async handler(ctx, args) {
    return await ctx.db.insert("students", {
      name: args.name,
      age: args.age,
      departmentId: args.departmentId,
    });
  },
});

export const getStudentsWithDepartments = query({
  args: {},
  async handler(ctx) {
    const students = await ctx.db.query("students").collect();
    return Promise.all(
      students.map(async (s) => ({
        ...s,
        department: await ctx.db.get(s.departmentId),
      }))
    );
  },
});
