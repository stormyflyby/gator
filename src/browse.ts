import { getPostsForUser } from "./lib/db/queries/posts.js";
import { SelectUser } from "./lib/db/schema.js";

export async function handlerBrowse(
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) {
  let postLimit = 2;
  if (args.length > 0) {
    const num = parseInt(args[0]);
    if (!Number.isNaN(num)) {
      postLimit = num;
    }
  }

  const posts = await getPostsForUser(user.id, postLimit);

  if (posts.length === 0) {
    console.log("You have no posts to view. Follow feeds to view their posts.");
  }

  for (const post of posts) {
    console.log(post.title);
    if (post.publishedAt) {
      console.log(post.publishedAt.toDateString());
    }
    console.log(post.description);
    console.log(post.url + "\n");
  }
}
