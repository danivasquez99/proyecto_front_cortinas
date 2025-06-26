import { ProductImage } from '../types/ProductImage';
import { loadLuminaScript } from '../utils/lumina';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/images';

declare function msg(options: any): void;

// ✅ Alertas reutilizables
const showError = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'center',
  });
};

const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 3000,
    position: 'center',
  });
};

// ✅ Formateo de fecha
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd},${mm},${yyyy}`;
};

// ✅ Transformar para mostrar (puedes ajustar según necesidad)
const parseImage = (img: ProductImage): ProductImage => ({
  ...img,
  uploadedAt: formatDate(img.uploadedAt),
});

// 🔍 Obtener todas las imágenes
export const fetchAllImages = async (): Promise<ProductImage[]> => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw await res.json();
    const data: ProductImage[] = await res.json();
    return data.map(parseImage);
  } catch (err: any) {
    await showError(err.message || 'Error al obtener imágenes');
    throw err;
  }
};

// 🔍 Obtener imagen por ID
export const fetchImageById = async (id: number): Promise<ProductImage> => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw await res.json();
    const data: ProductImage = await res.json();
    return parseImage(data);
  } catch (err: any) {
    await showError(err.message || 'Error al obtener imagen');
    throw err;
  }
};

// 🔍 Obtener imagen por ID de producto
export const fetchImageByProductId = async (productId: number): Promise<ProductImage> => {
  try {
    const res = await fetch(`${BASE_URL}/product/${productId}`);
    if (!res.ok) throw await res.json();
    const data: ProductImage = await res.json();
    return parseImage(data);
  } catch (err: any) {
    await showError(err.message || 'Error al obtener imagen del producto');
    throw err;
  }
};

// 📤 Subir imagen
export const uploadImage = async (productId: number, file: File): Promise<void> => {
  const formData = new FormData();
  formData.append('productId', productId.toString());
  formData.append('file', file);

  try {
    const res = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) throw await res.json();

    const result = await res.text();
    await showSuccess('Imagen subida correctamente');
    console.log('URL de imagen subida:', result);
  } catch (err: any) {
    await showError(err.message || 'Error al subir imagen');
    throw err;
  }
};

// ❌ Eliminar imagen por ID
export const deleteImage = async (id: number): Promise<void> => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw await res.json();
  } catch (err: any) {
    throw err;
  }
};
