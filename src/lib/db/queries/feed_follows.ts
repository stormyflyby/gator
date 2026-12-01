import { and, eq } from "drizzle-orm";
import { db } from "../index.js";
import {
  feedFollows,
  feeds,
  InsertFeedFollow,
  SelectFeedFollow,
  users,
} from "../schema.js";

export async function createFeedFollow(
  feedFollow: InsertFeedFollow,
): Promise<FeedFollowResult> {
  const [newFeedFollow] = await db
    .insert(feedFollows)
    .values(feedFollow)
    .returning();

  const [result] = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      userId: feedFollows.userId,
      feedId: feedFollows.feedId,
      username: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .where(eq(feedFollows.id, newFeedFollow.id))
    .innerJoin(users, eq(users.id, feedFollows.userId))
    .innerJoin(feeds, eq(feeds.id, feedFollows.feedId));

  return result;
}

export async function getFeedFollowsForUser(
  userId: string,
): Promise<FeedFollowResult[] | undefined> {
  const result = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      userId: feedFollows.userId,
      feedId: feedFollows.feedId,
      username: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .where(eq(feedFollows.userId, userId))
    .innerJoin(users, eq(users.id, feedFollows.userId))
    .innerJoin(feeds, eq(feeds.id, feedFollows.feedId));

  if (result.length === 0) {
    return undefined;
  }

  return result;
}

export async function deleteFeedFollow(
  userId: string,
  feedId: string,
): Promise<SelectFeedFollow | undefined> {
  const result = await db
    .delete(feedFollows)
    .where(and(eq(feedFollows.userId, userId), eq(feedFollows.feedId, feedId)))
    .returning();

  if (result.length === 0) {
    return undefined;
  }

  return result[0];
}

type FeedFollowResult = SelectFeedFollow & {
  username: string;
  feedName: string;
};
