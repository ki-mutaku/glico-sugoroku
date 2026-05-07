import { Card } from "./index";

export const MVP_CARDS: Record<string, Card> = {
  "buff-plus-2": {
    id: "buff-plus-2",
    name: "+2マス",
    type: "BUFF",
    description: "じゃんけんに勝った時、進む歩数を+2する",
  },
  "debuff-half-time": {
    id: "debuff-half-time",
    name: "タイムカット",
    type: "DEBUFF",
    description: "他のじゃんけん勝者の入力時間を半分にする",
  },
};
