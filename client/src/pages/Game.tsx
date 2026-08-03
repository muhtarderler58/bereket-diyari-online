import { useState } from "react";
import "./Game.css";

function Game() {
  const [fields, setFields] = useState<number[]>([
  0, 0, 0, 0,
  0, 0, 0, 0,
]);

  const [toast, setToast] = useState("");

  const handleFieldClick = (index: number) => {
    const current = fields[index];

    // Boş tarla → Ek
    if (current === 0) {
      const newFields = [...fields];
      newFields[index] = 1;
      setFields(newFields);

      setTimeout(() => {
        setFields((prev) => {
          const updated = [...prev];
          updated[index] = 2;
          return updated;
        });
      }, 5000);
    }

    // Hasat
    if (current === 2) {
      const newFields = [...fields];
      newFields[index] = 0;
      setFields(newFields);

      setToast("🌾 +1 Buğday toplandı!");

setTimeout(() => {
  setToast("");
}, 2000);
    }
  };

  return (
    <div className="game">
      <div className="topbar">
        <div>💰 Gold: <b>5000</b></div>
        <div>💎 Elmas: <b>100</b></div>
        <div>⭐ Seviye: <b>1</b></div>
      </div>

      <div className="world">
        <div className="house">🏠</div>

        <div className="fields">
          {fields.map((field, index) => (
            <div
              key={index}
              className="field"
              onClick={() => handleFieldClick(index)}
            >
              {field === 0 && "⬜"}
              {field === 1 && "🌱"}
              {field === 2 && "🌾"}
            </div>
          ))}
        </div>
      </div>

      <div className="bottombar">
        <button>🎒 Envanter</button>
        <button>🛒 Market</button>
        <button>⚙ Menü</button>
      </div>
    </div>
  );
}

export default Game;