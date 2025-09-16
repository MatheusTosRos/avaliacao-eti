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

  // Busca por ID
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
        border: "1px solid #ccc",
        marginBottom: "20px",
      }}
    >
      <h2>{editId ? "Editar Periférico" : "Cadastrar Periférico"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <button type="submit">{editId ? "Atualizar" : "Salvar"}</button>
      </form>

      <div style={{ marginTop: "10px" }}>
        <input
          type="number"
          placeholder="Buscar por ID"
          value={buscaId}
          onChange={(e) =>
            setBuscaId(e.target.value === "" ? "" : Number(e.target.value))
          }
        />
        <button type="button" onClick={handleBuscarPorId}>
          Buscar
        </button>
        {perifericoEncontrado && <p>Resultado: {perifericoEncontrado.nome}</p>}
      </div>

      <ul>
        {perifericos.map((p) => (
          <li key={p.id ?? p.nome}>
            {p.nome}{" "}
            {p.id !== undefined && (
              <>
                <button onClick={() => handleEdit(p)}>Editar</button>
                <button onClick={() => handleDelete(p.id!)}>Excluir</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}