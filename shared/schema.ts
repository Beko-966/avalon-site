import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(), // Lucide icon name
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  client: text("client"),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  isFeatured: boolean("is_featured").default(false),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertServiceSchema = createInsertSchema(services).omit({ id: true });
export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });
export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  businessName: text("business_name").notNull(),
  city: text("city").notNull(),
  role: text("role").notNull(),
  businessType: text("business_type").notNull(),
  targetAudience: text("target_audience").array().notNull(),
  companySize: text("company_size").notNull(),
  brandStyle: text("brand_style").array(),
  toneOfVoice: text("tone_of_voice").array(),
  uniqueness: text("uniqueness"),
  website: text("website"),
  socialLinks: text("social_links"),
  hasRunAds: boolean("has_run_ads").default(false),
  platforms: text("platforms").array(),
  monthlyBudget: text("monthly_budget").notNull(),
  marketingGoals: text("marketing_goals").array().notNull(),
  mainChallenge: text("main_challenge"),
  urgency: text("urgency").notNull(),
  whatsapp: text("whatsapp").notNull(),
  email: text("email"),
  bestContactTime: text("best_contact_time"),
  consent: boolean("consent").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true });
export const insertConsultationSchema = createInsertSchema(consultations).omit({ id: true, createdAt: true });

export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = z.infer<typeof insertConsultationSchema>;
