import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { getAuthCredentials } from './authService';
import { ProductImage } from '../types/ProductImage';

declare function msg(options: any): void;

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/products';

function withAuth(url: string): string {
  const { email, password } = getAuthCredentials();
  return `${url}?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
}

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

/** Subir imagen de producto */
export const uploadProductImage = async (productId: number, file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${productId}/images`),
      method: 'POST',
      data: formData,
      contentType: false,
      processData: false,
      success: async (urlPath) => {
        await showSuccess('Imagen subida correctamente');
        resolve(urlPath); // devuelve la URL de la imagen
      },
      error: async (xhr) => {
        await showError(`Error al subir imagen: ${xhr.status}`);
        reject(xhr);
      }
    });
  });
};

/** Listar imágenes por producto */
export const getProductImages = async (productId: number): Promise<ProductImage[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${productId}/images`),
      method: 'GET',
      success: async (data) => {
        resolve(data); // array de ProductImage
      },
      error: async (xhr) => {
        await showError(`Error al cargar imágenes: ${xhr.status}`);
        reject(xhr);
      }
    });
  });
};

/** Subir imagen + actualizar campo imageUrl del producto */
export const uploadAndSetMainImage = async (productId: number, file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  return new Promise((resolve, reject) => {
    $.ajax({
      url: withAuth(`${BASE_URL}/${productId}/images/full`),
      method: 'POST',
      data: formData,
      contentType: false,
      processData: false,
      success: async (imageUrl) => {
        await showSuccess('Imagen principal actualizada');
        resolve(imageUrl); // URL guardada en el campo imageUrl del producto
      },
      error: async (xhr) => {
        await showError(`Error al actualizar imagen principal: ${xhr.status}`);
        reject(xhr);
      }
    });
  });
};
