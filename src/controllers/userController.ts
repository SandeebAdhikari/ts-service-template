import { getUsers } from "../services/userService";

export async function listUserNames() {
  const users = await getUsers();
  return users.map((u) => u.name.toUpperCase());
}
