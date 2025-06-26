import { Raffle } from '../types/Raffle';

// Puedes mover estas funciones a un util si quieres reutilizarlas en otros servicios
import Swal from "sweetalert2";

const BASE_URL = "http://localhost:8080/api/raffle";

const showSuccess = (msg: string) => {
  Swal.fire({
    icon: "success",
    title: "Éxito",
    text: msg,
    timer: 1800,
    showConfirmButton: false,
    position: "top-end",
    toast: true,
  });
};

const showError = (msg: string) => {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: msg,
    confirmButtonColor: "#d33",
    position: "top-end",
    toast: true,
  });
};

const confirmAction = async (title: string, text: string) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí",
    cancelButtonText: "No",
    reverseButtons: true,
  });
  return result.isConfirmed;
};

export const getAllRaffles = async (): Promise<Raffle[]> => {
  const res = await fetch(BASE_URL);
  return await res.json() as Raffle[];
};

export const getRaffleById = async (id: number): Promise<Raffle> => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json() as Raffle;
};

export const createRaffle = async (raffle: Raffle): Promise<void> => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(raffle),
    });
    if (!res.ok) throw new Error("Error al crear sorteo");
    showSuccess("Sorteo creado correctamente");
  } catch (error: any) {
    showError(error.message || "Error al crear sorteo");
    throw error;
  }
};

// Nuevo método para crear sorteo con imagen
export const createRaffleWithImage = async (
  raffle: {
    title: string;
    description: string;
    conditions?: string;
    status: string;
    raffledate: string; // formato YYYY-MM-DD
  },
  imageFile: File
): Promise<void> => {
  const formData = new FormData();
  formData.append("title", raffle.title);
  formData.append("description", raffle.description);
  if (raffle.conditions) formData.append("conditions", raffle.conditions);
  formData.append("status", raffle.status);
  formData.append("raffledate", raffle.raffledate);
  formData.append("image", imageFile);

  try {
    for (let pair of formData.entries()) {
  console.log(pair[0], pair[1]);
}
    const res = await fetch(`${BASE_URL}/create/with-image`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error("Error al crear sorteo con imagen");
    showSuccess("Sorteo creado correctamente");
  } catch (error: any) {
    showError(error.message || "Error al crear sorteo con imagen");
    throw error;
  }
};

export const updateRaffle = async (id: number, raffle: Raffle): Promise<void> => {
  const confirmed = await confirmAction(
    "¿Actualizar sorteo?",
    "¿Deseas actualizar este sorteo?"
  );
  if (!confirmed) return;

  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(raffle),
    });
    if (!res.ok) throw new Error("Error al actualizar sorteo");
    showSuccess("Sorteo actualizado correctamente");
  } catch (error: any) {
    showError(error.message || "Error al actualizar sorteo");
    throw error;
  }
};

export const deleteRaffle = async (id: number): Promise<void> => {
  const confirmed = await confirmAction(
    "¿Eliminar sorteo?",
    "¿Deseas eliminar este sorteo? Esta acción no se puede deshacer."
  );
  if (!confirmed) return;

  try {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar sorteo");
    showSuccess("Sorteo eliminado correctamente");
  } catch (error: any) {
    showError(error.message || "Error al eliminar sorteo");
    throw error;
  }
};