import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
  title: string;
  link: string;
  description: string;
  items: any[];
};

export async function fetchFeed(feedURL: string) {
  const headers = new Headers();
  headers.set("User-Agent", "gator");

  const options = {
    headers,
  };

  const responseXML = await (await fetch(feedURL, options)).text();

  const parser = new XMLParser({ processEntities: false });
  const responseObj = parser.parse(responseXML);

  if (!("rss" in responseObj) || !("channel" in responseObj.rss)) {
    throw new Error("invalid response");
  }

  const channel = responseObj.rss.channel;

  const requiredFields = ["title", "link", "description"];
  for (const field of requiredFields) {
    if (!(field in channel)) {
      throw new Error("invalid response when fetching feed");
    }
  }

  const title: string = channel.title;
  const link: string = channel.link;
  const description: string = channel.description;

  const items: {
    title: string;
    link: string;
    description: string;
    pubDate: Date;
  }[] = [];

  if ("item" in channel) {
    if (Array.isArray(channel.item)) {
      const requiredItemFields = ["title", "link", "description", "pubDate"];

      let validItem = true;
      for (const item of channel.item) {
        for (const field of requiredItemFields) {
          if (!(typeof item === "object" && field in item)) {
            validItem = false;
            console.log(`missing ${field} in ${item}`);
            break;
          }
        }

        if (validItem) {
          items.push(item);
        }
      }
    } else {
      items.push(channel.item);
    }
  }

  const result = {
    title,
    link,
    description,
    items,
  };
  return result;
}
