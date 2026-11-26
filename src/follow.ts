import { readConfig } from "./config.js";
import { createFeedFollow } from "./lib/db/queries/feed_follows.js";
import { getFeedByURL } from "./lib/db/queries/feeds.js";
import { getUserByName } from "./lib/db/queries/users.js";

export async function handlerFollow(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected URL");
  }

  const url = args[0];
  const feed = await getFeedByURL(url);
  if (feed === undefined) {
    throw new Error("feed not found");
  }

  const username = readConfig().currentUserName;
  const user = await getUserByName(username);
  if (user === undefined) {
    throw new Error("current user not found in database");
  }

  const feedFollow = await createFeedFollow({
    userId: user.id,
    feedId: feed.id,
  });

  console.log("Feed followed!");
  console.log(`Feed: ${feedFollow.feedName}`);
  console.log(`User: ${feedFollow.username}`);
}
