import fs, { readFileSync } from "fs";
import os from "os";
import path from "path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(userName: string) {
  const config = readConfig();
  config.currentUserName = userName;
  writeConfig(config);
}

export function readConfig(): Config {
  const path = getConfigFilePath();
  const stringData = fs.readFileSync(path, { encoding: "utf-8" });
  const rawConfig = JSON.parse(stringData);
  const config = validateConfig(rawConfig);
  return config;
}

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): void {
  const path = getConfigFilePath();
  const fileConfig = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };
  const data = JSON.stringify(fileConfig);
  fs.writeFileSync(path, data);
}

function validateConfig(rawConfig: any): Config {
  const dburl = rawConfig.db_url || "";
  const currentUserName = rawConfig.current_user_name || "";

  return {
    dbUrl: dburl,
    currentUserName,
  };
}
