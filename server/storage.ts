import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import { contactRequests, type InsertContactRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

class Storage {
  private db!: DrizzleD1Database;

  init(d1: D1Database) {
    this.db = drizzle(d1);
  }

  async createContactRequest(data: InsertContactRequest) {
    const id = crypto.randomUUID();
    const newContact = { ...data, id };
    await this.db.insert(contactRequests).values(newContact).execute();
    return newContact;
  }

  async getContactRequests() {
    return this.db.select().from(contactRequests).all();
  }

  async getContactRequest(id: string) {
    return this.db.select().from(contactRequests).where(eq(contactRequests.id, id)).get();
  }

  async deleteContactRequest(id: string) {
    await this.db.delete(contactRequests).where(eq(contactRequests.id, id)).execute();
  }
}

export const storage = new Storage();