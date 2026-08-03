import { useState } from "react";
import "./App.css";
import Game from "./pages/Game";

function App() {
  const [gameStarted, setGameStarted] = useState(false);

  if (gameStarted) {
    return <Game />;
  }

  return (
    <div className="menu">
      <h1>🌾 Bereket Diyarı Online</h1>

      <button onClick={() => setGameStarted(true)}>
        ▶ OYNA
      </button>

      <button>⚙ AYARLAR</button>

      <button>🚪 ÇIKIŞ</button>

      <p>v0.0.1 Alpha</p>
    </div>
  );
}

export default App;