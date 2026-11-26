import { readConfig } from "./config.js";
import { getFeedFollowsForUser } from "./lib/db/queries/feed_follows.js";
import { getUserById, getUserByName } from "./lib/db/queries/users.js";

export async function handlerFollowing(cmdName: string, ...args: string[]) {
  const username = readConfig().currentUserName;
  const user = await getUserByName(username);
  if (user === undefined) {
    throw new Error("current user not found in database");
  }

  const feedFollows = await getFeedFollowsForUser(user.id);
  if (feedFollows === undefined) {
    console.log("You are not following any feeds");
    return;
  }

  console.log(`Feeds followed for ${username}:`);
  for (const feedFollow of feedFollows) {
    console.log(`* ${feedFollow.feedName}`);
  }
}
