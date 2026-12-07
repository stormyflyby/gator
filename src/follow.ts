import { createFeedFollow } from "./lib/db/queries/feed_follows.js";
import { getFeedByURL } from "./lib/db/queries/feeds.js";
import { SelectUser } from "./lib/db/schema.js";

export async function handlerFollow(
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected URL");
  }

  const url = args[0];
  const feed = await getFeedByURL(url);
  if (feed === undefined) {
    throw new Error("feed not found");
  }

  let feedFollow;
  try {
    feedFollow = await createFeedFollow({
      userId: user.id,
      feedId: feed.id,
    });
  } catch (err) {
    console.log("You already followed this feed.");
    return;
  }

  console.log("Feed followed!");
  console.log(`Feed: ${feedFollow.feedName}`);
  console.log(`User: ${feedFollow.username}`);
}
