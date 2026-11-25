import { setUser } from "./config.js";
import { getUserByName } from "./lib/db/queries/users.js";

// The function's name has the word "login", but apparently "login" should also be passed as an argument?
export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected username");
  }

  const username = args[0];

  const dbResult = await getUserByName(username);
  if (dbResult === undefined) {
    throw new Error(`user ${username} not found`);
  }

  setUser(username);
  console.log(`username set to ${username}`);
}
