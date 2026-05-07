import { describe, it, expect } from "vitest";
import { app } from "./app";

describe("Backend HTTP Server", () => {
  it("GET / should return running message", async () => {
    // サーバーを実際に起動せず、Honoの内部機能でリクエストをシミュレート
    const res = await app.request("/");

    // ステータスコードが200(OK)であることを確認
    expect(res.status).toBe(200);
    // レスポンスのテキストが期待通りか確認
    expect(await res.text()).toBe("Glico Game Backend is running!");
  });
});
