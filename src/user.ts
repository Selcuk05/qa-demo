import type { User } from "./api";

export async function getUser(id: number): Promise<User | null> {
  const res = await fetch(`/api/users/${id}.json`);
  if (res.status === 200) {
    const data: User = await res.json();
    return data;
  }
  return null;
}
