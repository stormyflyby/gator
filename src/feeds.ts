import { getAllFeeds } from "./lib/db/queries/feeds.js";
import { getUserById } from "./lib/db/queries/users.js";

export async function handlerFeeds(cmdName: string, ...args: string[]) {
  const feeds = await getAllFeeds();

  if (feeds === undefined) {
    console.log("no feeds found");
    return;
  }

  for (const feed of feeds) {
    let user;
    try {
      user = await getUserById(feed.userId);
    } catch (err) {
      throw new Error("get user failed");
    }
    if (user === undefined) {
      throw new Error("feed's user not found");
    }

    console.log(feed.name);
    console.log(`* URL: ${feed.url}`);
    console.log(`* User: ${user.name}\n`);
  }
}
