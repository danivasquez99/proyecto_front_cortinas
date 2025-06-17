import { Raffle } from '../types/Raffle';

const BASE_URL = "http://localhost:8080/api/raffle";

export const getAllRaffles = async (): Promise<Raffle[]> => {
  const res = await fetch(BASE_URL);
  return await res.json() as Raffle[];
};

export const getRaffleById = async (id: number): Promise<Raffle> => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json() as Raffle;
};

export const createRaffle = async (raffle: Raffle): Promise<void> => {
  await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(raffle),
  });
};

export const updateRaffle = async (id: number, raffle: Raffle): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(raffle),
  });
};

export const deleteRaffle = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};