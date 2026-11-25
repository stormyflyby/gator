import { eq } from "drizzle-orm";
import { db } from "../index.js";
import { InsertUser, SelectUser, users } from "../schema.js";

export async function createUser(user: InsertUser) {
  const [result] = await db.insert(users).values(user).returning();
  return result;
}

export async function getUserByName(
  name: string,
): Promise<SelectUser | undefined> {
  const result = await db.select().from(users).where(eq(users.name, name));

  if (result.length === 0) {
    return undefined;
  }

  return result[0];
}

export async function getUserById(id: string): Promise<SelectUser | undefined> {
  const result = await db.select().from(users).where(eq(users.id, id));

  if (result.length === 0) {
    return undefined;
  }

  return result[0];
}

export async function getAllUsers(): Promise<SelectUser[] | undefined> {
  const result = await db.select().from(users);

  if (result.length === 0) {
    return undefined;
  }

  return result;
}

export async function deleteAllUsers() {
  await db.delete(users);
}
