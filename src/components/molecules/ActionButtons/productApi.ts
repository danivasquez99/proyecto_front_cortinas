import { loadLuminaScript } from '../../../utils/lumina'; 

declare function msg(options: any): void;  // para evitar errores TS

const API_URL = 'http://localhost:8080/api/products'; 

/**
 * Elimina un producto dado su ID.
 * @param id ID del producto
 * @returns Promesa con el resultado de la operación
 */
export const deleteProductById = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Error al eliminar el producto: ${response.status}`);
    }

    console.log(`Producto con ID ${id} eliminado exitosamente`);

    // Cargar lumina y mostrar alerta de éxito
    await loadLuminaScript();
    msg({
      theme: 'success',
      title: '¡Éxito!',
      text: `Producto con ID ${id} eliminado correctamente.`,
      duration: 3000,
    });

  } catch (error) {
    console.error('Error eliminando el producto:', error);

    // Cargar lumina y mostrar alerta de error
    await loadLuminaScript();
    msg({
      theme: 'error',
      title: 'Error',
      text: `No se pudo eliminar el producto: ${error}`,
      duration: 4000,
    });

    throw error;
  }
};
