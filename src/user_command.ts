import { CommandHandler } from "./command.js";
import { readConfig } from "./config.js";
import { getUserByName } from "./lib/db/queries/users.js";
import { SelectUser } from "./lib/db/schema.js";

export type UserCommandHandler = (
  cmdName: string,
  user: SelectUser,
  ...args: string[]
) => Promise<void>;

export function middlewareLoggedIn(
  handler: UserCommandHandler,
): CommandHandler {
  return async function (cmdName: string, ...args: string[]) {
    const username = readConfig().currentUserName;
    const user = await getUserByName(username);

    if (user === undefined) {
      throw new Error(
        `current user ${username} not found in database; please login or register a new user`,
      );
    }

    await handler(cmdName, user, ...args);
  };
}
