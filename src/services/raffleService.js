const BASE_URL = "http://localhost:8080/api/raffle";

export const getAllRaffles = async () => {
  const res = await fetch(BASE_URL);
  return await res.json();
};

export const getRaffleById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json();
};

export const createRaffle = async (raffle) => {
  await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(raffle),
  });
};

export const updateRaffle = async (id, raffle) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(raffle),
  });
};

export const deleteRaffle = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};