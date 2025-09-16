import axios from "axios";

const API_URL = "http://localhost:8080";

export interface Periferico {
  id?: number;
  nome: string;
}

export interface Computador {
  id?: number;
  nome: string;
  cor: string;
  dataFabricacao: number;
  perifericos: Periferico[];
}

export interface ComputadorDTO {
  nome: string;
  cor: string;
  dataFabricacao: number;
  perifericosIds: number[];
}

export const getComputadores = async (): Promise<Computador[]> => {
  const res = await axios.get<Computador[]>(`${API_URL}/computadores`);
  return res.data;
};

export const getComputadorById = async (id: number): Promise<Computador> => {
  const res = await axios.get<Computador>(`${API_URL}/computadores/${id}`);
  return res.data;
};

export const createComputador = async (
  computador: ComputadorDTO
): Promise<Computador> => {
  const res = await axios.post<Computador>(
    `${API_URL}/computadores`,
    computador
  );
  return res.data;
};

export const updateComputador = async (
  id: number,
  computador: ComputadorDTO
): Promise<Computador> => {
  const res = await axios.put<Computador>(
    `${API_URL}/computadores/${id}`,
    computador
  );
  return res.data;
};

export const deleteComputador = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/computadores/${id}`);
};

export const getPerifericos = async (): Promise<Periferico[]> => {
  const res = await axios.get<Periferico[]>(`${API_URL}/perifericos`);
  return res.data;
};

export const getPerifericoById = async (id: number): Promise<Periferico> => {
  const res = await axios.get<Periferico>(`${API_URL}/perifericos/${id}`);
  return res.data;
};

export const createPeriferico = async (
  periferico: Periferico
): Promise<Periferico> => {
  const res = await axios.post<Periferico>(
    `${API_URL}/perifericos`,
    periferico
  );
  return res.data;
};

export const updatePeriferico = async (
  id: number,
  periferico: Periferico
): Promise<Periferico> => {
  const res = await axios.put<Periferico>(
    `${API_URL}/perifericos/${id}`,
    periferico
  );
  return res.data;
};

export const deletePeriferico = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/perifericos/${id}`);
};