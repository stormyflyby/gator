import { getFeedFollowsForUser } from "./lib/db/queries/feed_follows.js";
import { SelectUser } from "./lib/db/schema.js";

export async function handlerFollowing(
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) {
  const feedFollows = await getFeedFollowsForUser(user.id);
  if (feedFollows === undefined) {
    console.log("You are not following any feeds");
    return;
  }

  console.log(`Feeds followed for ${user.name}:`);
  for (const feedFollow of feedFollows) {
    console.log(`* ${feedFollow.feedName}`);
  }
}
