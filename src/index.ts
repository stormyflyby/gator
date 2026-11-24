import { CommandsRegistry, registerCommand, runCommand } from "./command.js";
import { handlerLogin } from "./login.js";
import { handlerRegister } from "./register.js";
import { handlerReset } from "./reset.js";
import { handlerUsers } from "./users.js";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);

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
