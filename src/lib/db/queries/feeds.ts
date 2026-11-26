import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { feeds, InsertFeed, SelectFeed } from "../schema.js";

export async function createFeed(feed: InsertFeed) {
  const [result] = await db.insert(feeds).values(feed).returning();
  return result;
}

export async function getAllFeeds(): Promise<SelectFeed[] | undefined> {
  const result = await db.select().from(feeds);

  if (result.length === 0) {
    return undefined;
  }

  return result;
}

export async function getFeedByURL(
  url: string,
): Promise<SelectFeed | undefined> {
  const result = await db.select().from(feeds).where(eq(feeds.url, url));

  if (result.length === 0) {
    return undefined;
  }
  return result[0];
}
