import { fetchFeed } from "./fetch_feed.js";

export async function handlerAgg(cmdName: string, ...args: string[]) {
  // if (args.length === 0) {
  //   throw new Error("no arguments given; expected URL");
  // }

  const feedURL = "https://www.wagslane.dev/index.xml";

  const rssFeed = await fetchFeed(feedURL);

  console.log(JSON.stringify(rssFeed));
}
