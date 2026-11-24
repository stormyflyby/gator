import { deleteUsers } from "./lib/db/queries/users.js";

export async function handlerReset(cmdName: string, ...args: string[]) {
  try {
    await deleteUsers();
  } catch (err) {
    throw new Error("database reset failed");
  }
  console.log("database reset");
}
