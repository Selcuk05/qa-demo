import { afterEach, describe, expect, it, vi } from "vitest";
import { getUsers } from "./api";

const users = [
  { id: 1, name: "Ada Lovelace", email: "ada@example.com", city: "Londra" },
];

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getUsers", () => {
  it("kullanıcı listesini döndürür", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify(users), { status: 200 }),
        ),
    );
    await expect(getUsers()).resolves.toEqual(users);
  });

  it("sunucu hatasında hata fırlatır", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 500 })),
    );
    await expect(getUsers()).rejects.toThrow("500");
  });
});
