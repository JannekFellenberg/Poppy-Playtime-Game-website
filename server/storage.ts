import { chapters, type Chapter, type InsertChapter } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getChapters(): Promise<Chapter[]>;
  createChapter(chapter: InsertChapter): Promise<Chapter>;
}

export class DatabaseStorage implements IStorage {
  async getChapters(): Promise<Chapter[]> {
    return await db.select().from(chapters).orderBy(chapters.id);
  }

  async createChapter(insertChapter: InsertChapter): Promise<Chapter> {
    const [chapter] = await db
      .insert(chapters)
      .values(insertChapter)
      .returning();
    return chapter;
  }
}

export const storage = new DatabaseStorage();
