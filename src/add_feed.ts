import { fetchFeed } from "./fetch_feed.js";
import { createFeedFollow } from "./lib/db/queries/feed_follows.js";
import { createFeed } from "./lib/db/queries/feeds.js";
import { SelectFeed, SelectUser } from "./lib/db/schema.js";

export async function handlerAddFeed(
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) {
  if (args.length < 2) {
    throw new Error("not enough arguments given; expected feed name and URL");
  }

  const name = args[0];
  const url = args[1];

  try {
    await fetchFeed(url);
  } catch (err) {
    throw new Error(`url ${url} does not return a valid response`);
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
