import { fetchFeed } from "./fetch_feed.js";
import {
  deleteFeedByID,
  getNextFeedToFetch,
  markFeedFetched,
} from "./lib/db/queries/feeds.js";
import { createPost } from "./lib/db/queries/posts.js";

export async function handlerAgg(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error(
      "no arguments given; expected feed collection interval (e.g. 3000ms, 20s, 1h, 2m)",
    );
  }

  const timeBetweenReqsString = args[0];
  const timeBetweenReqs = parseDuration(timeBetweenReqsString);
  if (timeBetweenReqs === -1) {
    throw new Error(
      "invalid feed collection interval; a valid interval is a number followed by ms, s, m, or h (e.g. 3000ms, 20s, 1h, 2m)",
    );
  }

  console.log(
    `Collecting feeds every ${timeBetweenReqsString} (${timeBetweenReqs} ms)`,
  );

  const catchHandler = function (err: any) {
    console.error(`error getting feed: ${err}`);
  };

  scrapeFeeds().catch(catchHandler);
  const interval = setInterval(() => {
    scrapeFeeds().catch(catchHandler);
  }, timeBetweenReqs);

  // use SIGINT to stop feed collection
  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator");
      clearInterval(interval);
      resolve();
    });
  });
}

// returns -1 when durationString is invalid
function parseDuration(durationString: string): number {
  const regex = /^\d+(ms|s|m|h)$/;
  const match = durationString.match(regex);

  if (match === null || match.at(0) === undefined) {
    console.log("first catch");
    return -1;
  }

  const matchedString = match.at(0)!;

  // duration string in ms
  if (matchedString.at(-2) === "m") {
    return Number.parseInt(
      matchedString.substring(0, matchedString.length - 2),
    );
  }

  const baseNumber = Number.parseInt(
    matchedString.substring(0, matchedString.length - 1),
  );
  const unitMultipliers: [string, number][] = [
    ["s", 1000],
    ["m", 1000 * 60],
    ["h", 1000 * 60 * 60],
  ];

  for (const unitMultiplier of unitMultipliers) {
    if (matchedString.at(-1) === unitMultiplier[0]) {
      return baseNumber * unitMultiplier[1];
    }
  }

  return -1;
}

async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();

  if (feed === undefined) {
    throw new Error("no feeds to scrape");
  }

  let fetched;
  try {
    fetched = await fetchFeed(feed.url);
  } catch (err) {
    const errMsg = `feed ${feed.name} contains invalid url ${feed.url}; `;
    const deleteResult = await deleteFeedByID(feed.id);
    if (deleteResult === undefined) {
      throw new Error(errMsg + "error deleting feed");
    }
    throw new Error(errMsg + "feed deleted");
  }

  const marked = await markFeedFetched(feed.id);

  if (marked === undefined) {
    throw new Error(`error marking feed ${feed.name} as fetched`);
  }

  console.log(`Scraping ${feed.name}`);
  for (const item of fetched.items) {
    await createPost({
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt: new Date(item.pubDate),
      feedId: feed.id,
    });
  }
}
