import { useState, useEffect, useMemo } from "react";

function App() {
  // všechny PINy od 0000 do 9999 od Dafci Drgacu :)
  const pins = useMemo(
    () => Array.from({ length: 10000 }, (_, i) => String(i).padStart(4, "0")),
    []
  );

  // uložené zaškrtnuté PINy
  const [selected, setSelected] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("selectedPins_v2")) || []);
    } catch {
      return new Set();
    }
  });

  const [query, setQuery] = useState("");

  // filtrovat jen nezaškrtnuté + vyhledávání
  const filteredPins = pins.filter(
    (p) => !selected.has(p) && p.includes(query)
  );

  // uložit do localStorage
  useEffect(() => {
    localStorage.setItem("selectedPins_v2", JSON.stringify(Array.from(selected)));
  }, [selected]);

  // přepnout zaškrtnutí PINu
  const togglePin = (pin) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(pin)) next.delete(pin);
      else next.add(pin);
      return next;
    });
  };

  // vymazat vše
  const clearAll = () => {
    if (window.confirm("Opravdu vymazat všechny zaškrtnuté PINy?")) {
      setSelected(new Set());
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>PINY 0000–9999</h1>

      <input
        type="text"
        placeholder="Hledat PIN..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 8, marginBottom: 10 }}
      />

      <button onClick={clearAll} style={{ marginLeft: 10 }}>
        Vymazat všechny
      </button>

      <p>Zobrazeno: {filteredPins.length} PINů</p>

      <div
        style={{
          height: 500,
          overflowY: "scroll",
          border: "1px solid #ccc",
          padding: 10,
        }}
      >
        {filteredPins.map((pin) => (
          <label
            key={pin}
            style={{
              display: "block",
              marginBottom: 5,
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={selected.has(pin)}
              onChange={() => togglePin(pin)}
            />{" "}
            {pin}
          </label>
        ))}
      </div>

      <p style={{ marginTop: 10, color: "gray" }}>
        Zaškrtnuté PINy se ukládají do paměti a po obnovení stránky zůstanou
        schované ✅
      </p>
    </div>
  );
}

export default App;
