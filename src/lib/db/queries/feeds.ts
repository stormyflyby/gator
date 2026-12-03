import { eq, sql } from "drizzle-orm";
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

export async function deleteFeedByID(
  id: string,
): Promise<SelectFeed | undefined> {
  const result = await db.delete(feeds).where(eq(feeds.id, id)).returning();

  if (result.length === 0) {
    return undefined;
  }
  return result[0];
}

export async function markFeedFetched(
  feedId: string,
): Promise<SelectFeed | undefined> {
  const currentTime = new Date();
  const result = await db
    .update(feeds)
    .set({ updatedAt: currentTime, lastFetchedAt: currentTime })
    .where(eq(feeds.id, feedId))
    .returning();

  if (result.length === 0) {
    return undefined;
  }

  return result[0];
}

export async function getNextFeedToFetch(): Promise<SelectFeed | undefined> {
  const result: SelectFeed[] = await db.execute(
    sql`select * from ${feeds} order by ${feeds.lastFetchedAt} nulls first`,
  );

  if (result.length === 0) {
    return undefined;
  }

  return result[0];
}
