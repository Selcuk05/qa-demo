import { getUsers } from "./api";
import { getUser } from "./user";

const list = document.querySelector<HTMLUListElement>("#users")!;
const detail = document.querySelector<HTMLElement>("#detail")!;

async function showDetail(id: number): Promise<void> {
  const user = await getUser(id);
  detail.hidden = false;
  detail.textContent = user
    ? `${user.name} · ${user.email} · ${user.city}`
    : "Kullanıcı bulunamadı.";
}

async function render(): Promise<void> {
  const users = await getUsers();
  list.innerHTML = "";
  for (const user of users) {
    const item = document.createElement("li");
    item.textContent = `${user.name} · ${user.city}`;
    item.addEventListener("click", () => showDetail(user.id));
    list.append(item);
  }
}

render();
