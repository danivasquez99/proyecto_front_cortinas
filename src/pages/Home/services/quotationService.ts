export type Quotation = {
  idQuotation: number;
  description: string;
  status: string; // Estado de la cotización (por ejemplo, 'activa', 'finalizada', etc.)
  estimatedTotal: number; // Precio estimado de la cotización
  userId: number; // ID del usuario asociado (en este caso, por defecto 1)
};

const API_URL = "http://localhost:8080/api/quotations";

// Obtener todas las cotizaciones
export const fetchQuotations = async (): Promise<Quotation[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener cotizaciones");
    return await response.json(); // Devuelve todas las cotizaciones
  } catch (error) {
    console.error("Error al cargar cotizaciones:", error);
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
  } catch (error) {
    console.error("Error al eliminar cotización:", error);
  }
};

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
    return await response.json(); // Devuelve la cotización creada
  } catch (error) {
    console.error("Error al crear cotización:", error);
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
    return await response.json(); // Devuelve la cotización actualizada
  } catch (error) {
    console.error("Error al actualizar cotización:", error);
    throw error;
  }
};
