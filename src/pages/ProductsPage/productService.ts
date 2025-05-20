import { loadLuminaScript } from '../../utils/lumina';
declare function msg(options: any): void;

type Product = {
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
      position: 'top-right'
    });
    return [];
  }
};
