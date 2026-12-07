import { handlerAddFeed } from "./add_feed.js";
import { handlerAgg } from "./agg.js";
import { handlerBrowse } from "./browse.js";
import { CommandsRegistry, registerCommand, runCommand } from "./command.js";
import { handlerFeeds } from "./feeds.js";
import { handlerFollow } from "./follow.js";
import { handlerFollowing } from "./following.js";
import { handlerLogin } from "./login.js";
import { handlerRegister } from "./register.js";
import { handlerReset } from "./reset.js";
import { handlerUnfollow } from "./unfollow.js";
import { middlewareLoggedIn } from "./user_command.js";
import { handlerUsers } from "./users.js";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));

  const args = process.argv;
  if (args.length < 3) {
    throw new Error(
      "not enough arguments provided\nusage: npm run start <commandName> <arguments>",
    );
  }

  const cmdName = args[2];
  const cmdArgs = args.slice(3);
  try {
    await runCommand(registry, cmdName, ...cmdArgs);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
  process.exit(0);
}

main();
