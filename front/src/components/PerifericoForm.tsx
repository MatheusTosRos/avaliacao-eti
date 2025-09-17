import React, { useState, useEffect } from "react";
import type { Periferico } from "../services/api";
import {
  getPerifericos,
  createPeriferico,
  updatePeriferico,
  deletePeriferico,
  getPerifericoById,
} from "../services/api";

export default function PerifericoForm() {
  const [nome, setNome] = useState<string>("");
  const [perifericos, setPerifericos] = useState<Periferico[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const [buscaId, setBuscaId] = useState<number | "">("");
  const [perifericoEncontrado, setPerifericoEncontrado] =
    useState<Periferico | null>(null);

  useEffect(() => {
    carregarPerifericos();
  }, []);

  const carregarPerifericos = async () => {
    const data = await getPerifericos();
    setPerifericos(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId !== null) {
        await updatePeriferico(editId, { nome });
        setEditId(null);
      } else {
        await createPeriferico({ nome });
      }
      setNome("");
      carregarPerifericos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (p: Periferico) => {
    setNome(p.nome);
    if (p.id !== undefined) setEditId(p.id);
  };

  const handleDelete = async (id: number) => {
    await deletePeriferico(id);
    carregarPerifericos();
  };

  const handleBuscarPorId = async () => {
    if (buscaId === "") return;
    const p = await getPerifericoById(Number(buscaId));
    setPerifericoEncontrado(p);
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "700px",
        margin: "30px auto",
        background: "#121212",
        border: "2px solid #4a148c",
        borderRadius: "10px",
        boxShadow: "0 0 15px rgba(0,255,200,0.2)",
        fontFamily: "'Courier New', monospace",
        color: "#e0e0e0",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#00e5c0",
          textShadow: "0 0 6px #00e5c0",
        }}
      >
        {editId ? "✏️ Editar Periférico" : "➕ Cadastrar Periférico"}
      </h2>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "4px",
            border: "2px solid #4a148c",
            background: "#1c1c1c",
            color: "#00e5c0",
            fontFamily: "inherit",
          }}
        />
        <button
          type="submit"
          style={{
            background: editId ? "#8e24aa" : "#00e5c0",
            border: "none",
            padding: "10px 15px",
            borderRadius: "4px",
            color: "#121212",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 0 8px rgba(0,255,200,0.5)",
          }}
        >
          {editId ? "Atualizar" : "Salvar"}
        </button>
      </form>

      {/* Busca por ID */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <input
          type="number"
          placeholder="Buscar por ID"
          value={buscaId}
          onChange={(e) =>
            setBuscaId(e.target.value === "" ? "" : Number(e.target.value))
          }
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "4px",
            border: "2px solid #4a148c",
            background: "#1c1c1c",
            color: "#00e5c0",
            fontFamily: "inherit",
          }}
        />
        <button
          type="button"
          onClick={handleBuscarPorId}
          style={{
            background: "#4a148c",
            border: "none",
            padding: "10px 15px",
            borderRadius: "4px",
            color: "#00e5c0",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 0 8px rgba(74,20,140,0.7)",
          }}
        >
          Buscar
        </button>
      </div>

      {perifericoEncontrado && (
        <p
          style={{
            background: "#1c1c1c",
            padding: "10px",
            borderRadius: "6px",
            textAlign: "center",
            color: "#00e5c0",
            border: "1px dashed #4a148c",
          }}
        >
          🔎 Resultado: <strong>{perifericoEncontrado.nome}</strong>
        </p>
      )}

      {/* Lista */}
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {perifericos.map((p) => (
          <li
            key={p.id ?? p.nome}
            style={{
              background: "#1c1c1c",
              marginBottom: "10px",
              padding: "12px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #4a148c",
              color: "#e0e0e0",
            }}
          >
            <span style={{ fontWeight: "bold", color: "#00e5c0" }}>
              {p.nome}
            </span>
            {p.id !== undefined && (
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={() => handleEdit(p)}
                  style={{
                    background: "#6a1b9a",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    color: "#00e5c0",
                    cursor: "pointer",
                  }}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(p.id!)}
                  style={{
                    background: "#b71c1c",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Excluir
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
