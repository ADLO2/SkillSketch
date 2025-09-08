import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userInformation = pgTable("user_information", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  professionalTitle: text("professional_title").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  location: text("location"),
  profilePicture: text("profile_picture"),
  professionalSummary: text("professional_summary"),
  skills: jsonb("skills").$type<{
    frontend: string[];
    backend: string[];
    tools: string[];
    other: string[];
  }>(),
  education: jsonb("education").$type<Array<{
    id: string;
    degree: string;
    institution: string;
    startDate: string;
    endDate: string;
    description?: string;
  }>>(),
  socialLinks: jsonb("social_links").$type<{
    linkedin?: string;
    github?: string;
    portfolio?: string;
    twitter?: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const experiences = pgTable("experiences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  companyName: text("company_name").notNull(),
  position: text("position").notNull(),
  companyLogo: text("company_logo"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date"),
  location: text("location"),
  description: text("description").notNull(),
  technologies: jsonb("technologies").$type<string[]>(),
  achievements: jsonb("achievements").$type<string[]>(),
  employmentType: text("employment_type").default("Full-time"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(),
  type: text("type").notNull(), // "certification", "award", "achievement"
  issuer: text("issuer"),
  issuedDate: text("issued_date"),
  expiryDate: text("expiry_date"),
  credentialId: text("credential_id"),
  credentialUrl: text("credential_url"),
  description: text("description"),
  icon: text("icon"),
  color: text("color"),
  tags: jsonb("tags").$type<string[]>(),
  metrics: jsonb("metrics").$type<{
    value: string;
    label: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert schemas
export const insertUserInformationSchema = createInsertSchema(userInformation).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertExperienceSchema = createInsertSchema(experiences).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type InsertUserInformation = z.infer<typeof insertUserInformationSchema>;
export type UserInformation = typeof userInformation.$inferSelect;

export type InsertExperience = z.infer<typeof insertExperienceSchema>;
export type Experience = typeof experiences.$inferSelect;

export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type Achievement = typeof achievements.$inferSelect;

export type Portfolio = {
  userInformation: UserInformation | null;
  experiences: Experience[];
  achievements: Achievement[];
};
