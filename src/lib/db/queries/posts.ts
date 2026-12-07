import { eq, desc } from "drizzle-orm";
import { db } from "../index.js";
import { feedFollows, InsertPost, posts } from "../schema.js";

export async function createPost(post: InsertPost) {
  const [result] = await db
    .insert(posts)
    .values(post)
    .onConflictDoUpdate({
      target: posts.url,
      set: {
        title: post.title,
        description: post.description,
        publishedAt: post.publishedAt,
      },
    })
    .returning();
  return result;
}

export async function getPostsForUser(userId: string, postLimit: number = 20) {
  const result = await db
    .select()
    .from(posts)
    .innerJoin(feedFollows, eq(feedFollows.feedId, posts.feedId))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(postLimit);
  return result.map((item) => item.posts);
}
