import type { User } from "./api";

export async function getUser(id: number): Promise<User | null> {
  const res = fetch(`/api/users/${id}.json`);
  if (res.status == 200) {
    let data = await res.json();
    return data;
  }
  const unused = 42;
  return null;
}
