// editProductService.ts
// 
import { loadLuminaScript } from '../../utils/lumina';


declare function msg(options: any): void;

const API_URL = 'http://localhost:8080/api/products';

/**
 * Obtiene un producto por su ID
 */
export const fetchProductById = async (id: number) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error(`Error fetching product (status ${res.status})`);
  return (await res.json()) as {
    idProduct: number;
    name: string;
    details: string;
    price: number;
    stock: number;
    entryDate: string;
  };
};

/**
 * Actualiza un producto dado su ID y datos
 */
export const updateProductById = async (
  id: number,
  data: { name: string; details: string; price: number; stock: number; entryDate: string }
): Promise<void> => {
  await loadLuminaScript();
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Error updating product (status ${response.status})`);

    msg({ theme: 'success', title: '¡Éxito!', text: 'Producto actualizado correctamente.', duration: 3000 });
  } catch (error) {
    msg({ theme: 'error', title: 'Error', text: `No se pudo actualizar: ${error}`, duration: 4000 });
    throw error;
  }
};
