import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Matrix Schema
export const matrices = pgTable("matrices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  topics: text("topics").array().notNull(),
  cells: jsonb("cells").notNull(),
  scoreSettings: jsonb("score_settings").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertMatrixSchema = createInsertSchema(matrices).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertMatrix = z.infer<typeof insertMatrixSchema>;
export type Matrix = typeof matrices.$inferSelect;

// Cell Data Types
export const cellDataSchema = z.object({
  multipleChoice: z.number().min(0).default(0),
  trueFalse: z.number().min(0).default(0),
  essay: z.number().min(0).default(0),
  questionPosition: z.string().default(""),
  specification: z.string().default(""),
});

export type CellData = z.infer<typeof cellDataSchema>;

export const scoreSettingsSchema = z.object({
  knowledge: z.number().min(0).max(100).default(40),
  comprehension: z.number().min(0).max(100).default(40),
  application: z.number().min(0).max(100).default(20),
});

export type ScoreSettings = z.infer<typeof scoreSettingsSchema>;
