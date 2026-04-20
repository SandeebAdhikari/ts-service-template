import { fetchUsersFromData } from "../data/userData";
import { User } from "../types/user";

export async function getUsers(): Promise<User[]> {
  const res = await fetchUsersFromData();
  return res as unknown as User[]; // ❌ hidden bug
}
