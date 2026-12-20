import { getUsers } from "./api";

const list = document.querySelector<HTMLUListElement>("#users")!;

async function render(): Promise<void> {
  const users = await getUsers();
  list.innerHTML = "";
  for (const user of users) {
    const item = document.createElement("li");
    item.textContent = `${user.name} · ${user.city}`;
    list.append(item);
  }
}

render();
