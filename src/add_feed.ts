import { readConfig } from "./config.js";
import { createFeedFollow } from "./lib/db/queries/feed_follows.js";
import { createFeed } from "./lib/db/queries/feeds.js";
import { getUserByName } from "./lib/db/queries/users.js";
import { SelectFeed, SelectUser } from "./lib/db/schema.js";

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
  if (args.length < 2) {
    throw new Error("not enough arguments given; expected feed name and URL");
  }

  const name = args[0];
  const url = args[1];

  const username = readConfig().currentUserName;
  const user = await getUserByName(username);

  if (user === undefined) {
    throw new Error(`current user ${username} not found in database`);
  }

  let feed;
  try {
    feed = await createFeed({ name, url, userId: user.id });
  } catch (err) {
    throw new Error(`failed to add feed: ${err}`);
  }

  await createFeedFollow({ feedId: feed.id, userId: user.id });

  console.log(`Added ${feed.name} as ${user.name}`);
  printFeed(feed, user);
}

function printFeed(feed: SelectFeed, user: SelectUser) {
  console.log(`Feed: ${JSON.stringify(feed)}`);
  console.log(`User: ${JSON.stringify(user)}`);
}
