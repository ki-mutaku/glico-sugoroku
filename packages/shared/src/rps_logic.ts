import { RPSHand } from "./types";

// 結果の型を定義
export type RPSResult = "player1" | "player2" | "draw";

/**
 * 2人のジャンケンの勝敗を判定する関数
 */
export function evaluateRPS(
  player1Hand: RPSHand,
  player2Hand: RPSHand,
): RPSResult {
  if (player1Hand === player2Hand) {
    return "draw";
  }

  // player1が勝つ条件
  if (
    (player1Hand === "ROCK" && player2Hand === "SCISSORS") ||
    (player1Hand === "SCISSORS" && player2Hand === "PAPER") ||
    (player1Hand === "PAPER" && player2Hand === "ROCK")
  ) {
    return "player1";
  }
  return "player2";
}
