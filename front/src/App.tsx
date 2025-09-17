import React from "react";
import ComputadorForm from "./components/ComputadorForm";
import PerifericoForm from "./components/PerifericoForm";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#171717", // fundo dark total
        color: "#e0e0e0",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
            fontSize: "2rem",
            color: "#1abc9c", // verde água no título principal
            textShadow: "0 0 10px rgba(26,188,156,0.7)",
          }}
        >
          💻 Gerenciamento de Computadores e Periféricos
        </h1>

        <div
          style={{
            display: "grid",
            gap: "30px",
          }}
        >
          <PerifericoForm />
          <ComputadorForm />
        </div>
      </div>
    </div>
  );
}

export default App;
