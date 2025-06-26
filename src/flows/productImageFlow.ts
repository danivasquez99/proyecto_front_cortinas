import { Product } from '../types/Product';
import { ProductImage } from '../types/ProductImage';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  fetchAllProducts,
} from '../services/productService';
import {
  uploadImage,
  deleteImage,
  fetchImageByProductId,
  fetchAllImages,
} from '../services/productImageService';
import { loadLuminaScript } from '../utils/lumina';


declare function msg(options: any): void;

const showError = async (text: string) => {
  await loadLuminaScript();
  msg({ theme: 'error', title: 'Error', text, duration: 3000, position: 'center' });
};

const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({ theme: 'success', title: 'Éxito', text, duration: 3000, position: 'center' });
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForImage = async (productId: number, retries = 5, delayMs = 300): Promise<ProductImage | null> => {
  for (let i = 0; i < retries; i++) {
    try {
      const image = await fetchImageByProductId(productId);
      if (image && image.urlPath) return image;
    } catch (e) {
      await delay(delayMs);
    }
  }
  return null;
};

export const createProductWithImageFlow = async (
  productInput: Omit<Product, 'idProduct' | 'imageUrl' | 'createdAt'> & { details?: string },
  file: File
): Promise<void> => {
  try {
    console.log('[Flow] Iniciando creación de producto con imagen...');

    const product: Product = {
      idProduct: 0,
      name: productInput.name,
      details: productInput.details || '', 
      price: productInput.price,
      stock: productInput.stock,
      entryDate: productInput.entryDate,
      imageUrl: '',
      createdAt: new Date().toISOString(),
    };

    console.log('[Flow] Producto construido:', product);

    console.log('[Flow] Enviando a createProduct()');
    await createProduct(product);
    console.log('[Flow] Producto creado exitosamente');

    console.log('[Flow] Fetching todos los productos...');
    const products = await fetchAllProducts();
    console.log('[Flow] Productos obtenidos:', products);

    const last = products[products.length - 1];
    const newId = last?.idProduct;
    console.log('[Flow] Último ID producto:', newId);

    if (!newId) {
      await showError('No se pudo obtener el ID del nuevo producto.');
      return;
    }

    console.log(`[Flow] Subiendo imagen para productId: ${newId}`);
    await uploadImage(newId, file);
    console.log('[Flow] Imagen subida');

    console.log('[Flow] Esperando confirmación de imagen subida...');
    const img = await waitForImage(newId);
    console.log('[Flow] Imagen confirmada:', img);

    const imageUrl = img?.urlPath || '';
    console.log('[Flow] URL de imagen confirmada:', imageUrl);

    console.log('[Flow] Enviando updateProduct con nueva URL');
    await updateProduct(newId, { ...product, imageUrl });
    console.log('[Flow] Producto actualizado con imagen');

    await showSuccess('Producto creado con imagen');
    console.log('[Flow] Flujo completado con éxito');

  } catch (err) {
    console.error('[ERROR en createProductWithImageFlow]', err);
    await showError('No se pudo completar el flujo de creación con imagen');
  }
};


export const updateProductWithImageFlow = async (
  id: number,
  updated: Omit<Product, 'idProduct'>,
  file?: File
): Promise<void> => {
  try {
    let imageUrl = updated.imageUrl;
    if (file) {
      await deleteImage(id);
      await uploadImage(id, file);
      const img = await waitForImage(id);
      imageUrl = img?.urlPath || imageUrl;
    }
    await updateProduct(id, { ...updated, imageUrl });
    await showSuccess('Producto actualizado con imagen');
  } catch (err) {
    await showError('No se pudo actualizar el producto con imagen');
  }
};

export const deleteProductWithImageFlow = async (id: number): Promise<void> => {
  try {

    try {
      const image = await fetchImageByProductId(id);
      if (image && image.idImage) await deleteImage(image.idImage);
    } catch {
      // no image found or error ignored
    }

    await deleteProduct(id);
  } catch (err) {
    await showError('No se pudo eliminar el producto con imagen');
  }
};

export const listProductsWithImagesFlow = async (): Promise<(Product & { image?: ProductImage })[]> => {
  try {
    const [products, images] = await Promise.all([fetchAllProducts(), fetchAllImages()]);
    return products.map((product) => ({
      ...product,
      image: images.find((img) => img.productId === product.idProduct)
    }));
  } catch (err) {
    await showError('Error al obtener productos con imágenes');
    return [];
  }
};
