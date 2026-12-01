import { deleteFeedFollow } from "./lib/db/queries/feed_follows.js";
import { getFeedByURL } from "./lib/db/queries/feeds.js";
import { SelectUser } from "./lib/db/schema.js";

export async function handlerUnfollow(
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected URL");
  }

  const rejectionMsg = "you are not following a feed with that URL";

  const url = args[0];
  const feed = await getFeedByURL(url);
  if (feed === undefined) {
    throw new Error(rejectionMsg);
  }

  const feedFollow = await deleteFeedFollow(user.id, feed.id);
  if (feedFollow === undefined) {
    throw new Error(rejectionMsg);
  }

  console.log(`${feed.name} unfollowed as ${user.name}`);
}
