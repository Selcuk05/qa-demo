export interface User {
  id: number;
  name: string;
  email: string;
  city: string;
}

export async function getUsers(): Promise<User[]> {
  const res = await fetch("/api/users.json");
  if (!res.ok) {
    throw new Error(`Kullanıcılar alınamadı: ${res.status}`);
  }
  return (await res.json()) as User[];
}
