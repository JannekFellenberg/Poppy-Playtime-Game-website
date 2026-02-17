import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const chapters = pgTable("chapters", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  imageUrl: text("image_url").notNull(),
  price: text("price"), // Text to allow "Free" or formatted currency
  isReleased: boolean("is_released").default(true),
  releaseDate: text("release_date"), // For unreleased chapters
});

export const insertChapterSchema = createInsertSchema(chapters);
export type InsertChapter = z.infer<typeof insertChapterSchema>;
export type Chapter = typeof chapters.$inferSelect;
