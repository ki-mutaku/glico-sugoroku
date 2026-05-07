import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import type { Player } from "@my-glico-game/shared";

// サーバーのURL
const socket = io("http://localhost:3000");

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    socket.on("connect", () => setIsConnected(true));
    socket.on("disconnect", () => setIsConnected(false));

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  useEffect(() => {
    // サーバーからのロビー更新を受け取る
    socket.on("update_lobby", (updatedPlayers: Player[]) => {
      setPlayers(updatedPlayers);
    });

    return () => {
      socket.off("update_lobby");
    };
  }, []);

  const handleJoin = () => {
    if (!name) return;
    socket.emit("join_game", { name });
    setJoined(true);
  };

  const handleReady = () => {
    socket.emit("toggle_ready");
  };

  if (!joined) {
    return (
      <div>
        <h1>Glico Game - ログイン</h1>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="名前を入力"
        />
        <button onClick={handleJoin}>参加する</button>
      </div>
    );
  }

  const me = players.find((p) => p.id === socket.id);
  const allReady = players.length >= 2 && players.every((p) => p.isReady);

  return (
    <div>
      <h1>ロビー</h1>
      <ul>
        {players.map((p) => (
          <li key={p.id}>
            {p.name} {p.isHost ? "(HOST)" : ""} -{" "}
            {p.isReady ? "READY ✅" : "WAITING..."}
          </li>
        ))}
      </ul>

      {me?.isHost && (
        <button disabled={!allReady}>ゲーム開始（全員READYで有効）</button>
      )}

      {!me?.isHost && (
        <button onClick={handleReady}>
          {me?.isReady ? "READY解除" : "READY!"}
        </button>
      )}

      {!me?.isHost && (
        <button disabled={!allReady}>ゲーム開始（全員READYで有効）</button>
      )}
    </div>
  );
}
