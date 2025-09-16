import React from "react";
import ComputadorForm from "./components/ComputadorForm";
import PerifericoForm from "./components/PerifericoForm";

function App() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>Gerenciamento de Computadores e Periféricos</h1>
      <PerifericoForm />
      <ComputadorForm />
    </div>
  );
}

export default App;