import React, { useState, useEffect } from "react";
import type { Computador, Periferico } from "../services/api";
import {
  getComputadores,
  createComputador,
  updateComputador,
  deleteComputador,
  getPerifericos,
  getComputadorById,
} from "../services/api";

export default function ComputadorForm() {
  const [nome, setNome] = useState<string>("");
  const [cor, setCor] = useState<string>("");
  const [dataFabricacao, setDataFabricacao] = useState<number>(
    new Date().getFullYear()
  );
  const [perifericosDisponiveis, setPerifericosDisponiveis] = useState<
    Periferico[]
  >([]);
  const [perifericosSelecionados, setPerifericosSelecionados] = useState<
    number[]
  >([]);
  const [computadores, setComputadores] = useState<Computador[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  const [buscaId, setBuscaId] = useState<number | "">("");
  const [computadorEncontrado, setComputadorEncontrado] =
    useState<Computador | null>(null);

  useEffect(() => {
    carregarComputadores();
    carregarPerifericos();
  }, []);

  const carregarComputadores = async () => {
    const data = await getComputadores();
    setComputadores(data);
  };

  const carregarPerifericos = async () => {
    const data = await getPerifericos();
    setPerifericosDisponiveis(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const computadorData = {
      nome,
      cor,
      dataFabricacao,
      perifericosIds: perifericosSelecionados,
    };

    try {
      if (editId !== null) {
        await updateComputador(editId, computadorData);
        setEditId(null);
      } else {
        await createComputador(computadorData);
      }
      setNome("");
      setCor("");
      setDataFabricacao(new Date().getFullYear());
      setPerifericosSelecionados([]);
      carregarComputadores();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (c: Computador) => {
    setNome(c.nome);
    setCor(c.cor);
    setDataFabricacao(c.dataFabricacao);
    setPerifericosSelecionados(c.perifericos.map((p) => p.id!));
    if (c.id !== undefined) setEditId(c.id);
  };

  const handleDelete = async (id: number) => {
    await deleteComputador(id);
    carregarComputadores();
  };

  const togglePeriferico = (id: number) => {
    setPerifericosSelecionados((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  const handleBuscarPorId = async () => {
    if (buscaId === "") return;
    const c = await getComputadorById(Number(buscaId));
    setComputadorEncontrado(c);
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
        {editId ? "💻 Editar Computador" : "💻 Cadastrar Computador"}
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "2px solid #4a148c",
            background: "#1c1c1c",
            color: "#00e5c0",
            fontFamily: "inherit",
          }}
        />
        <input
          type="text"
          placeholder="Cor"
          value={cor}
          onChange={(e) => setCor(e.target.value)}
          required
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "2px solid #4a148c",
            background: "#1c1c1c",
            color: "#00e5c0",
            fontFamily: "inherit",
          }}
        />
        <input
          type="number"
          placeholder="Ano de Fabricação"
          value={dataFabricacao}
          onChange={(e) => setDataFabricacao(Number(e.target.value))}
          required
          style={{
            padding: "10px",
            borderRadius: "4px",
            border: "2px solid #4a148c",
            background: "#1c1c1c",
            color: "#00e5c0",
            fontFamily: "inherit",
          }}
        />

        <div
          style={{
            background: "#1c1c1c",
            borderRadius: "6px",
            padding: "12px",
            border: "1px solid #4a148c",
          }}
        >
          <p
            style={{
              marginBottom: "8px",
              fontWeight: "bold",
              color: "#9b59b6",
            }}
          >
            Periféricos:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {perifericosDisponiveis.map((p) => (
              <label
                key={p.id}
                style={{
                  background: perifericosSelecionados.includes(p.id!)
                    ? "#00e5c0"
                    : "#3a3a4d",
                  padding: "6px 12px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  color: "#121212",
                  fontWeight: "500",
                  border: "1px solid #4a148c",
                }}
              >
                <input
                  type="checkbox"
                  checked={perifericosSelecionados.includes(p.id!)}
                  onChange={() => togglePeriferico(p.id!)}
                  style={{ marginRight: "6px" }}
                />
                {p.nome}
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          style={{
            background: editId ? "#9b59b6" : "#00e5c0",
            border: "none",
            padding: "12px",
            borderRadius: "6px",
            color: "#121212",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "10px",
            boxShadow: editId
              ? "0 0 8px rgba(155,89,182,0.7)"
              : "0 0 8px rgba(0,229,192,0.7)",
          }}
        >
          {editId ? "Atualizar" : "Salvar"}
        </button>
      </form>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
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
            borderRadius: "6px",
            color: "#00e5c0",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 0 6px rgba(74,20,140,0.7)",
          }}
        >
          Buscar
        </button>
      </div>

      {computadorEncontrado && (
        <div
          style={{
            background: "#1c1c1c",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "20px",
            border: "1px dashed #4a148c",
            color: "#00e5c0",
          }}
        >
          <p>
            🔎 <strong>{computadorEncontrado.nome}</strong> -{" "}
            {computadorEncontrado.cor} ({computadorEncontrado.dataFabricacao})
          </p>
          <p>
            Periféricos:{" "}
            {computadorEncontrado.perifericos.map((p) => p.nome).join(", ")}
          </p>
        </div>
      )}

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {computadores.map((c) => (
          <li
            key={c.id ?? c.nome}
            style={{
              background: "#1c1c1c",
              marginBottom: "10px",
              padding: "12px",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #4a148c",
            }}
          >
            <div>
              <strong style={{ color: "#00e5c0" }}>{c.nome}</strong> -{" "}
              <span style={{ color: "#9b59b6" }}>{c.cor}</span> (
              {c.dataFabricacao})<br />
              <span style={{ fontSize: "0.9em", color: "#bbb" }}>
                Periféricos: {c.perifericos.map((p) => p.nome).join(", ")}
              </span>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => handleEdit(c)}
                style={{
                  background: "#9b59b6",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "4px",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(c.id!)}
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
          </li>
        ))}
      </ul>
    </div>
  );
}
