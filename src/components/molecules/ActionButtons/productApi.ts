import { loadLuminaScript } from '../../../utils/lumina';
declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const API_URL = 'http://localhost:8080/api/products';

/**
 * Muestra un confirm Lumina y espera la respuesta del usuario.
 */
const confirmLumina = (title: string, text: string): Promise<boolean> => {
  return new Promise(async (resolve) => {
    await loadLuminaScript();

    // Guardamos la función resolve en window para que Lumina la invoque
    window._luminaConfirmResolve = (ans: boolean) => {
      resolve(ans);
      delete window._luminaConfirmResolve;
    };

    msg({
      theme: 'info',
      title,
      text,
      duration: null,         // no cierra solo
      confirmBTN: true,
      confirmTXT: 'Sí',
      confirmCLICK: 'window._luminaConfirmResolve(true)',
      cancelBTN: true,
      cancelTXT: 'No',
      cancelCLICK: 'window._luminaConfirmResolve(false)',
      position: 'center',
    });
  });
};
/**
 * Elimina un producto dado su ID, obteniendo nombre primero, y mostrando confirmación.
 * @param id ID del producto
 */
export const deleteProductById = async (id: number): Promise<void> => {
  try {
    // Obtener detalles del producto
    const resGet = await fetch(`${API_URL}/${id}`);

    if (!resGet.ok) {
      throw new Error(`No se encontró el producto (status ${resGet.status})`);
    }

    const product = await resGet.json() as { name: string };
    const name = product.name;

    // Confirmación usando nombre
    const confirmed = await confirmLumina(
      'Confirmar eliminación',
      `¿Está seguro que desea eliminar el producto "${name}"?`
    );
    if (!confirmed) return;

    // Eliminar producto
    const resDel = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!resDel.ok) throw new Error(`Error al eliminar (status ${resDel.status})`);

    await loadLuminaScript();
    msg({
      theme: 'success',
      title: '¡Éxito!',
      text: `El producto "${name}" ha sido eliminado correctamente.`,
      duration: 3000,
    });
  } catch (error) {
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