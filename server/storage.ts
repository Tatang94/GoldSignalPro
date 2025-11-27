import { db } from "./db";
import { signals, type Signal, type InsertSignal } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getAllSignals(): Promise<Signal[]>;
  getSignal(id: string): Promise<Signal | undefined>;
  createSignal(signal: InsertSignal): Promise<Signal>;
  updateSignal(id: string, signal: Partial<InsertSignal>): Promise<Signal | undefined>;
  deleteSignal(id: string): Promise<void>;
}

export class DBStorage implements IStorage {
  async getAllSignals(): Promise<Signal[]> {
    return db.select().from(signals).orderBy(desc(signals.createdAt));
  }

  async getSignal(id: string): Promise<Signal | undefined> {
    const result = await db.select().from(signals).where(eq(signals.id, id));
    return result[0];
  }

  async createSignal(insertSignal: InsertSignal): Promise<Signal> {
    const result = await db.insert(signals).values(insertSignal).returning();
    return result[0];
  }

  async updateSignal(id: string, updateData: Partial<InsertSignal>): Promise<Signal | undefined> {
    const result = await db
      .update(signals)
      .set(updateData)
      .where(eq(signals.id, id))
      .returning();
    return result[0];
  }

  async deleteSignal(id: string): Promise<void> {
    await db.delete(signals).where(eq(signals.id, id));
  }
}

export const storage = new DBStorage();
