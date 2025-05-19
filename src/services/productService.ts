// src/services/productService.ts
import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Product } from '../types/Product';

declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/products';

const showError = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'top-right'
  });
};

const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 2000,
    position: 'top-right'
  });
};

const confirmAction = async (title: string, text: string): Promise<boolean> => {
  await loadLuminaScript();
  return new Promise((resolve) => {
    // Se guarda el resolve en window para que el callback de Lumina lo invoque
    window._luminaConfirmResolve = (ans: boolean) => {
      resolve(ans);
      delete window._luminaConfirmResolve;
    };

    msg({
      theme: 'warning',
      title,
      text,
      duration: null,               // no se cierra solo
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
 * Obtiene todos los productos.
 */
export const getAllProducts = async (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'GET',
      success: async (data) => {
        await showSuccess('Productos cargados correctamente');
        resolve(data);
      },
      error: async (xhr) => {
        await showError(`Error al obtener productos: ${xhr.status}`);
        reject(new Error(`Error fetching products: ${xhr.status}`));
      }
    });
  });
};

/**
 * Obtiene un solo producto por su ID.
 */
export const getProductById = async (id: number): Promise<Product | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'GET',
      success: async (data) => {
        await showSuccess(`Producto ${id} obtenido`);
        resolve(data);
      },
      error: async (xhr) => {
        if (xhr.status === 404) {
          await showError(`Producto ${id} no encontrado`);
          resolve(null);
        } else {
          await showError(`Error al obtener producto ${id}: ${xhr.status}`);
          reject(new Error(`Error fetching product ${id}: ${xhr.status}`));
        }
      }
    });
  });
};

/**
 * Crea un nuevo producto (con confirmación).
 */
export const createProduct = async (product: Product): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Crear producto?',
    `¿Deseas crear el producto "${product.name}"?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(product),
      success: async (_data, _textStatus, xhr) => {
        if (xhr.status === 201) {
          await showSuccess('Producto creado correctamente');
          resolve();
        } else {
          await showError(`Error inesperado al crear producto: ${xhr.status}`);
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await showError(`Error al crear producto: ${xhr.status}`);
        reject(new Error(`Error creating product: ${xhr.status}`));
      }
    });
  });
};

/**
 * Actualiza un producto existente (con confirmación).
 */
export const updateProduct = async (product: Product): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Actualizar producto?',
    `¿Deseas actualizar el producto "${product.name}"?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${product.id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(product),
      success: async (_data, _textStatus, xhr) => {
        if (xhr.status === 204) {
          await showSuccess('Producto actualizado correctamente');
          resolve();
        } else {
          await showError(`Error inesperado al actualizar producto: ${xhr.status}`);
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await showError(`Error al actualizar producto: ${xhr.status}`);
        reject(new Error(`Error updating product ${product.id}: ${xhr.status}`));
      }
    });
  });
};

/**
 * Elimina un producto por su ID (con confirmación).
 */
export const deleteProduct = async (id: number): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Eliminar producto?',
    `¿Estás seguro de que deseas eliminar el producto con ID ${id}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'DELETE',
      success: async (_data, _textStatus, xhr) => {
        if (xhr.status === 204) {
          await showSuccess('Producto eliminado correctamente');
          resolve();
        } else {
          await showError(`Error inesperado al eliminar producto: ${xhr.status}`);
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await showError(`Error al eliminar producto ${id}: ${xhr.status}`);
        reject(new Error(`Error deleting product ${id}: ${xhr.status}`));
      }
    });
  });
};
