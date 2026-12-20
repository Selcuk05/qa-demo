import { afterEach, describe, expect, it, vi } from "vitest";
import { getUser } from "./user";

const ada = {
  id: 1,
  name: "Ada Lovelace",
  email: "ada@example.com",
  city: "Londra",
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getUser", () => {
  it("200 yanıtında kullanıcıyı döndürür", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(new Response(JSON.stringify(ada), { status: 200 })),
    );
    await expect(getUser(1)).resolves.toEqual(ada);
  });

  it("404 yanıtında null döndürür", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 404 })),
    );
    await expect(getUser(99)).resolves.toBeNull();
  });
});
