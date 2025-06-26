export type Material = {
  id: number;
  name: string;
  description: string;
  colors: string; // JSON string
  price_per_m2: number;
};

const API_URL = "http://localhost:8080/api/raw-materials";

// Obtener todos los materiales
export const fetchMaterials = async (): Promise<Material[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener materiales");
    return await response.json();
  } catch (error) {
    console.error("Error al cargar materiales:", error);
    return [];
  }
};

// Eliminar un material por ID
export const deleteMaterial = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Error al eliminar material");
  } catch (error) {
    console.error("Error al eliminar material:", error);
    throw error;
  }
};

// Crear un nuevo material
export const createMaterial = async (
  material: Omit<Material, "id">
): Promise<Material> => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(material),
    });
    if (!response.ok) throw new Error("Error al crear material");
    return await response.json();
  } catch (error) {
    console.error("Error al crear material:", error);
    throw error;
  }
};

// Actualizar un material existente
export const updateMaterial = async (
  id: number,
  material: Omit<Material, "id">
): Promise<Material> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(material),
    });
    if (!response.ok) throw new Error("Error al actualizar material");
    return await response.json();
  } catch (error) {
    console.error("Error al actualizar material:", error);
    throw error;
  }
};
