import { loadLuminaScript } from '../../utils/lumina';
declare function msg(options: any): void;

export type Product = {
  idProduct: number;
  name: string;
  details: string;
  price: number;
  stock: number;
  imageUrl?: string;
  entryDate?: string;
};

const API_URL = 'http://localhost:8080/api/products';

/**
 * Obtiene todos los productos desde la API.
 */
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      const data = (await res.json()) as Product[];

      const adaptedData = data.map((product) => ({
        ...product,
        id: product.idProduct,
      }));

      return adaptedData;
    } else if (res.status === 204) {
      return [];
    } else {
      throw new Error(`Error ${res.status} al obtener productos`);
    }
  } catch (error: any) {
    await loadLuminaScript();
    msg({
      theme: 'error',
      title: 'Error al cargar',
      text: error.message,
      duration: 3000,
      position: 'top-right',
    });
    return [];
  }
};

/**
 * Crear producto sin imagen.
 */
export const createProduct = async (productData: Product): Promise<void> => {
  await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });
};

/**
 * Crear producto con imagen (multipart/form-data).
 */
export const createProductWithImage = async (
  productData: any,
  imageFile: File
): Promise<boolean> => {
  const formData = new FormData();
  formData.append('name', productData.name);
  formData.append('description', productData.description); // este campo se mapea a 'details'
  formData.append('price', productData.price.toString());
  formData.append('stock', productData.stock.toString());
  formData.append('image', imageFile);

  try {
    const response = await fetch(`${API_URL}/with-image`, {
      method: 'POST',
      body: formData,
    });

    return response.ok;
  } catch (error) {
    await loadLuminaScript();
    msg({
      theme: 'error',
      title: 'Error al guardar',
      text: (error as Error).message,
      duration: 3000,
      position: 'top-right',
    });
    return false;
  }
};
