import { serve } from "@hono/node-server";
import { Server } from "socket.io";
import { GameState } from "@my-glico-game/shared";
import { app } from "./app";

const port = 3000;
const server = serve({
  fetch: app.fetch,
  port,
});

// Socket.ioのセットアップ
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// ゲーム状態の管理
const gameState: GameState = {
  status: "LOBBY",
  players: [],
  board: [],
  round: 0,
};

io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);

  // 参加イベント
  socket.on("join_game", (payload: { name: string }) => {
    // 最初のプレイヤーをホストにする
    const isHost = gameState.players.length === 0;

    const newPlayer = {
      id: socket.id,
      name: payload.name,
      isHost,
      isReady: isHost,
      position: 0,
      cards: [],
      selectedCardId: null,
      selectedRPS: null,
      glicoInput: null,
      isWinner: false,
    };

    gameState.players.push(newPlayer);

    // 全員に最新のプレイヤーリストを送信
    io.emit("update_lobby", gameState.players);
  });

  // READY切り替えイベント
  socket.on("toggle_ready", () => {
    const player = gameState.players.find((p) => p.id === socket.id);
    if (player && !player.isHost) {
      player.isReady = !player.isReady;
      io.emit("update_lobby", gameState.players);
    }
  });
  // 切断時の処理
  socket.on("disconnect", () => {
    gameState.players = gameState.players.filter((p) => p.id !== socket.id);
    io.emit("update_lobby", gameState.players);
  });
});

console.log(`Server is running on http://localhost:${port}`);
