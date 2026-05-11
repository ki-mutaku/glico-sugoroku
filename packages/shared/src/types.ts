export type RPSHand = "ROCK" | "PAPER" | "SCISSORS";
export type CardType = "BUFF" | "DEBUFF";
export type GameStatus =
  | "LOBBY"
  | "WAITING_CARD"
  | "WAITING_RPS"
  | "WAITING_GLICO"
  | "SHOWING_RESULT"
  | "FINISHED";

export interface Card {
  id: string;
  name: string;
  type: CardType;
  description: string;
}

export interface SquareGimmick {
  initialLetter: string; // ランダムな1文字
  genre: string; // ランダムなジャンル
  baseTimeLimit: number; // 基本時間
}

export interface Square {
  index: number;
  type: "NORMAL" | "CARD" | "GOAL";
  gimmick: SquareGimmick;
}

export interface Player {
  id: string;
  name: string;
  isHost: boolean;
  isReady: boolean;
  position: number;
  cards: Card[];
  selectedCardId: string | null;
  selectedRPS: RPSHand | null;
  glicoInput: string | null;
  isWinner: boolean; // ジャンケンで勝ったかどうか
}

export interface GameState {
  status: GameStatus;
  players: Player[];
  board: Square[];
  round: number;
}
