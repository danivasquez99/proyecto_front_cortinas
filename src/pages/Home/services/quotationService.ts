import { loadLuminaScript } from '../../../utils/lumina';
declare function msg(options: any): void;

export type Quotation = {
  idQuotation: number;
  description: string;
  status: string; // Estado de la cotización (por ejemplo, 'activa', 'finalizada', etc.)
  estimatedTotal: number; // Precio estimado de la cotización
  userId: number; // ID del usuario asociado (en este caso, por defecto 1)
};

const API_URL = "http://localhost:8080/api/quotations";

const showError = async (message: string) => {
  // Asegurarse de que el script de Lumina se haya cargado
  if (typeof msg === 'undefined') {
    console.log("Cargando Lumina...");
    await loadLuminaScript(); // Esperamos que Lumina se cargue si no está disponible
    console.log("Lumina cargado correctamente");
  }
  
  // Asegurándonos de que 'msg' esté disponible
  if (typeof msg !== 'undefined') {
    msg({
      theme: 'error',
      title: 'Error',
      text: message,
      duration: 3000,
      position: 'center'
    });
  } else {
    console.error("Lumina no se ha cargado correctamente.");
  }
};

// Obtener todas las cotizaciones
export const fetchQuotations = async (): Promise<Quotation[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener cotizaciones");
    return await response.json(); // Devuelve todas las cotizaciones
  } catch (error) {
    console.error("Error al cargar cotizaciones:", error);
    await showError("Error al cargar cotizaciones.");
    return [];
  }
};

// Eliminar una cotización por ID
export const deleteQuotation = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Error al eliminar cotización");
    await showError("Cotización eliminada con éxito.");
  } catch (error) {
    console.error("Error al eliminar cotización:", error);
    await showError("Error al eliminar la cotización.");
  }
};

// Crear una nueva cotización
// Crear una nueva cotización
export const createQuotation = async (
  quotation: Omit<Quotation, "idQuotation">
): Promise<Quotation> => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quotation),
    });
    if (!response.ok) throw new Error("Error al crear cotización");
    const createdQuotation = await response.json(); // Devuelve la cotización creada

    // Eliminar la llamada a showError para evitar que se muestre el mensaje de éxito en Lumina
    // await showError("Cotización creada con éxito.");

    return createdQuotation;
  } catch (error) {
    console.error("Error al crear cotización:", error);
    await showError("Error al crear la cotización.");
    throw error;
  }
};


// Actualizar una cotización existente
export const updateQuotation = async (
  id: number,
  quotation: Omit<Quotation, "idQuotation">
): Promise<Quotation> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quotation),
    });
    if (!response.ok) throw new Error("Error al actualizar cotización");
    const updatedQuotation = await response.json(); // Devuelve la cotización actualizada
    await showError("Cotización actualizada con éxito.");
    return updatedQuotation;
  } catch (error) {
    console.error("Error al actualizar cotización:", error);
    await showError("Error al actualizar la cotización.");
    throw error;
  }
};
