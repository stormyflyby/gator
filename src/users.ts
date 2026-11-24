import { readConfig } from "./config.js";
import { getAllUsers } from "./lib/db/queries/users.js";

export async function handlerUsers(cmdName: string, ...args: string[]) {
  const users = await getAllUsers();

  if (users === undefined) {
    console.log("no users found");
    return;
  }

  const config = readConfig();

  for (const user of users) {
    let msg = `* ${user.name}`;
    if (user.name === config.currentUserName) {
      msg += " (current)";
    }
    console.log(msg);
  }
}
