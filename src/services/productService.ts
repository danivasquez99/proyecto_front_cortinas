// src/services/productService.ts
import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Product } from '../types/Product';
import { getAuthCredentials } from './authService';

function withAuth(url: string): string {
  const { email, password } = getAuthCredentials();
  const qp = `?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
  return url + qp;
}
declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}
const { email, password } = getAuthCredentials();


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
    window._luminaConfirmResolve = (ans: boolean) => {
      resolve(ans);
      delete window._luminaConfirmResolve;
    };

    msg({
      theme: 'warning',
      title,
      text,
      duration: null,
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

export const getAllProducts = async (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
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
export const getProductById = async (id: number): Promise<Product | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${id}`),  // <— con withAuth
      method: 'GET',
      success: async (data) => { await showSuccess(`Producto ${id} obtenido`); resolve(data); },
      error: async (xhr) => {
        if (xhr.status === 404) { await showError(`Producto ${id} no encontrado`); resolve(null); }
        else { await showError(`Error al obtener producto ${id}: ${xhr.status}`); reject(xhr); }
      }
    });
  });
};

/** Crear */
export const createProduct = async (product: Product): Promise<void> => {
  if (!(await confirmAction('¿Crear producto?', `¿Deseas crear "${product.name}"?`))) return;
  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(BASE_URL),  // <— con auth
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(product),
      success: async (_d, _s, xhr) => {
        if (xhr.status === 201) { await showSuccess('Producto creado'); resolve(); }
        else { await showError(`Error inesperado: ${xhr.status}`); reject(xhr); }
      },
      error: async (xhr) => { await showError(`Error al crear: ${xhr.status}`); reject(xhr); }
    });
  });
};

/** Actualizar */
export const updateProduct = async (product: Product): Promise<void> => {
  if (!(await confirmAction('¿Actualizar producto?', `¿Actualizar "${product.name}"?`))) return;
  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${product.id}`), // <— con auth
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(product),
      success: async (_d, _s, xhr) => {
        if (xhr.status === 204) { await showSuccess('Producto actualizado'); resolve(); }
        else { await showError(`Error inesperado: ${xhr.status}`); reject(xhr); }
      },
      error: async (xhr) => { await showError(`Error al actualizar: ${xhr.status}`); reject(xhr); }
    });
  });
};

/** Eliminar */
export const deleteProduct = async (id: number): Promise<void> => {
  if (!(await confirmAction('¿Eliminar producto?', `¿Eliminar ID ${id}?`))) return;
  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${id}`),  // <— con auth
      method: 'DELETE',
      success: async (_d, _s, xhr) => {
        if (xhr.status === 204) { await showSuccess('Producto eliminado'); resolve(); }
        else { await showError(`Error inesperado: ${xhr.status}`); reject(xhr); }
      },
      error: async (xhr) => { await showError(`Error al eliminar: ${xhr.status}`); reject(xhr); }
    });
  });
};