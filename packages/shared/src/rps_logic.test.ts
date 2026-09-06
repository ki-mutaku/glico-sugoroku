import { describe, it, expect } from "vitest";
import { evaluateRPS } from "./rps_logic";

describe("じゃんけんの勝敗判定 (evaluateRPS)", () => {
  it("グー(rock) vs チョキ(scissors) なら、rockの勝ちになるべき", () => {
    // 実行：rockとscissorsを渡す
    const result = evaluateRPS("ROCK", "SCISSORS");
    // 検証：勝者は"player1"になることを期待する
    expect(result).toBe("player1");
  });

  it("グー(rock) vs パー(paper) なら、paperの勝ちになるべき", () => {
    const result = evaluateRPS("ROCK", "PAPER");
    expect(result).toBe("player2");
  });

  it("グー(rock) vs グー(rock)なら、引き分けになるべき", () => {
    const result = evaluateRPS("ROCK", "ROCK");
    expect(result).toBe("draw");
  });
});
