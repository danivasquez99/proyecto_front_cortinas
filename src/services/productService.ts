// src/services/productService.ts
import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Product, ProductFormData } from '../types/Product';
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

//crear producto con imagen
// Método para crear un producto con imagen
export const createProductWithImage = async (
  productData: ProductFormData,
  imageFile: File
): Promise<boolean> => {
  try {
    const { email, password } = getAuthCredentials();
    
    // Crear FormData para enviar datos multipart (incluida la imagen)
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('description', productData.description);
    formData.append('price', productData.price.toString());
    
    // Stock es opcional
    if (productData.stock !== undefined) {
      formData.append('stock', productData.stock.toString());
    }
    
    // Añadir imagen y credenciales
    formData.append('image', imageFile);
    formData.append('email', email);
    formData.append('password', password);
    
    // Utilizando jQuery para consistencia con el resto del código
    return new Promise((resolve) => {
      $.ajax({
        url: `${BASE_URL}/with-image`,
        type: 'POST',
        data: formData,
        processData: false,  // Importante: no procesar los datos (porque es FormData)
        contentType: false,  // Importante: no establecer contentType (para que el boundary se genere correctamente)
        success: async function() {
          await showSuccess('Producto creado exitosamente');
          resolve(true);
        },
        error: async function(jqXHR) {
          console.error('Error al crear producto con imagen:', jqXHR.responseText);
          await showError(`Error al crear producto: ${jqXHR.status} ${jqXHR.statusText}`);
          resolve(false);
        }
      });
    });
  } catch (error) {
    console.error('Error al crear producto con imagen:', error);
    await showError('Error en la conexión. Intente nuevamente.');
    return false;
  }
};

export async function updateProductWithImage(
  id: number,
  name: string,
  description: string,
  price: number,
  stock: number = 0,
  image: File
): Promise<void> {
  const { email, password } = getAuthCredentials();
  const url = `${BASE_URL}/with-image-update?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;

  const formData = new FormData();
  formData.append('id', id.toString());
  formData.append('name', name);
  formData.append('description', description);
  formData.append('price', price.toString());
  formData.append('stock', stock.toString());
  formData.append('image', image);

  try {
    const response = await fetch(url, {
      method: 'POST', // según tu controller usas @PostMapping
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      await showError(`Error al actualizar producto: ${errorText || response.statusText}`);
      throw new Error(errorText || 'Error al actualizar producto');
    }

    await showSuccess('Producto actualizado con éxito');
  } catch (error) {
    console.error('updateProductWithImage error:', error);
    await showError('Error inesperado al actualizar producto');
    throw error;
  }
}
