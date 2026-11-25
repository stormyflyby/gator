import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { feeds, InsertFeed } from "../schema.js";

export async function createFeed(feed: InsertFeed) {
  const [result] = await db.insert(feeds).values(feed).returning();
  return result;
}
