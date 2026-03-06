import { db } from "./db";
import { memories, letters, type Memory, type InsertMemory, type Letter, type InsertLetter } from "@shared/schema";

export interface IStorage {
  getMemories(): Promise<Memory[]>;
  getLetters(): Promise<Letter[]>;
  createMemory(memory: InsertMemory): Promise<Memory>;
  createLetter(letter: InsertLetter): Promise<Letter>;
}

export class DatabaseStorage implements IStorage {
  async getMemories(): Promise<Memory[]> {
    return await db.select().from(memories);
  }
  
  async getLetters(): Promise<Letter[]> {
    return await db.select().from(letters);
  }
  
  async createMemory(memory: InsertMemory): Promise<Memory> {
    const [inserted] = await db.insert(memories).values(memory).returning();
    return inserted;
  }
  
  async createLetter(letter: InsertLetter): Promise<Letter> {
    const [inserted] = await db.insert(letters).values(letter).returning();
    return inserted;
  }
}

export const storage = new DatabaseStorage();
