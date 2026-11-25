import { setUser } from "./config.js";
import { createUser } from "./lib/db/queries/users.js";

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected username");
  }

  const username = args[0];

  await createUser({ name: username });

  // User created successfully
  setUser(username);
  console.log(`user created and username set to ${username}`);
}
