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

  // Busca por ID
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
        border: "1px solid #ccc",
        marginBottom: "20px",
      }}
    >
      <h2>{editId ? "Editar Computador" : "Cadastrar Computador"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Cor"
          value={cor}
          onChange={(e) => setCor(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Ano de Fabricação"
          value={dataFabricacao}
          onChange={(e) => setDataFabricacao(Number(e.target.value))}
          required
        />

        <div>
          <p>Periféricos:</p>
          {perifericosDisponiveis.map((p) => (
            <label key={p.id}>
              <input
                type="checkbox"
                checked={perifericosSelecionados.includes(p.id!)}
                onChange={() => togglePeriferico(p.id!)}
              />
              {p.nome}
            </label>
          ))}
        </div>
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

        {computadorEncontrado && (
          <div>
            <p>Resultado:</p>
            <p>
              {computadorEncontrado.nome} - {computadorEncontrado.cor} (
              {computadorEncontrado.dataFabricacao}) - Periféricos:{" "}
              {computadorEncontrado.perifericos.map((p) => p.nome).join(", ")}
            </p>
          </div>
        )}
      </div>

      <ul>
        {computadores.map((c) => (
          <li key={c.id ?? c.nome}>
            {c.nome} - {c.cor} ({c.dataFabricacao}) - Periféricos:{" "}
            {c.perifericos.map((p) => p.nome).join(", ")}
            <>
              <button onClick={() => handleEdit(c)}>Editar</button>
              <button onClick={() => handleDelete(c.id!)}>Excluir</button>
            </>
          </li>
        ))}
      </ul>
    </div>
  );
}