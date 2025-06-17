// src/services/productService.ts
import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Product, ProductFormData } from '../types/Product';

// Declare msg as a global variable provided by Lumina
declare function msg(options: any): void;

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
    duration: 300,
    position: 'center'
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

export const getProductById = async (id: number): Promise<Product | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'GET',
      success: async (data) => {
        await showSuccess(`Producto "${data.name}" obtenido`);
        resolve(data);
      },
      error: async (xhr) => {
        if (xhr.status === 404) {
          await showError(`Producto no encontrado`);
          resolve(null);
        } else {
          await showError(`Error al obtener producto: ${xhr.status}`);
          reject(xhr);
        }
      }

    });
  });
};

/** Crear */
export const createProduct = async (product: Product): Promise<void> => {
  if (!(await confirmAction('¿Crear producto?', `¿Deseas crear "${product.name}"?`))) return;
  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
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
export const updateProduct = async (
  id: number,
  data: {
    name: string,
    description: string,
    price: number,
    stock?: number,
    imageUrl?: string,
  }
): Promise<void> => {
  if (!(await confirmAction('¿Actualizar producto?', `¿Actualizar "${data.name}"?`))) return;

  const updatedProduct = {
    id,
    name: data.name,
    description: data.description,
    price: data.price,
    stock: data.stock ?? 0,
    imageUrl: data.imageUrl?.trim() || 'https://static.vecteezy.com/system/resources/previews/022/059/000/non_2x/no-image-available-icon-vector.jpg'
  };

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(updatedProduct),
      success: async (_d, _s, xhr) => {
        if (xhr.status === 200) {
          await showSuccess('Producto actualizado');
          resolve();
        } else {
          await showError(`Error inesperado: ${xhr.status}`);
          reject(xhr);
        }
      },
      error: async (xhr) => {
        await showError(`Error al actualizar: ${xhr.status}`);
        reject(xhr);
      }
    });
  });
};


/** Eliminar */
export const deleteProduct = async (id: number): Promise<void> => {
  // Primero obtener el producto por ID
  const product = await getProductById(id);
  if (!product) return; // ya se muestra mensaje en getProductById

  if (!(await confirmAction('¿Eliminar producto?', `¿Eliminar "${product.name}"?`))) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'DELETE',
      success: async (_d, _s, xhr) => {
        if (xhr.status === 204) { await showSuccess('Producto eliminado'); resolve(); }
        else { await showError(`Error inesperado: ${xhr.status}`); reject(xhr); }
      },
      error: async (xhr) => { await showError(`Error al eliminar: ${xhr.status}`); reject(xhr); }
    });
  });
};

function formatDateToBackend(isoDate: string | number | Date) {
  var date = new Date(isoDate);
  var day = String(date.getDate()).padStart(2, '0');
  var month = String(date.getMonth() + 1).padStart(2, '0');
  var year = date.getFullYear();
  return day + '-' + month + '-' + year;
}


// Crear producto con imagen
export const createProductWithImage = async (
  productData: ProductFormData,
  imageFile: File
): Promise<boolean> => {
  try {
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('description', productData.description);
    formData.append('price', productData.price.toString());
    if (productData.stock !== undefined) {
      formData.append('stock', productData.stock.toString());
    }
    formData.append('entryDate', formatDateToBackend(productData.entryDate));
    formData.append('image', imageFile);

    return new Promise((resolve) => {
      $.ajax({
        url: `${BASE_URL}/with-image`,
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: async () => {
          await showSuccess('Producto creado exitosamente');
          resolve(true);
        },
        error: async (jqXHR) => {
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


// Actualizar producto con imagen
export async function updateProductWithImage(
  id: number,
  data: {
    name: string,
    description: string,
    price: number,
    stock?: number,
    entryDate: string; // Añadir entryDate aquí
  },
  image: File
): Promise<void> {
  const url = `${BASE_URL}/with-image-update`;

  const formData = new FormData();
  formData.append('id', id.toString());
  formData.append('name', data.name);
  formData.append('description', data.description);
  formData.append('price', data.price.toString());
  formData.append('stock', (data.stock ?? 0).toString());
  formData.append('entryDate', formatDateToBackend(data.entryDate)); // Formatear fecha
  formData.append('image', image);
  try {
    const response = await fetch(url, {
      method: 'POST',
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

