import { setUser } from "./config.js";

// The function's name has the word "login", but apparently "login" should also be passed as an argument?
export function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("no arguments given; expected username");
  }

  const username = args[0];
  setUser(username);
  console.log(`username set to ${username}`);
}
