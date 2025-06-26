import { Product } from '../types/Product';
import { loadLuminaScript } from '../utils/lumina';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/products';

declare function msg(options: any): void;

// Utilidad para mostrar errores con Lumina
const showError = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'center'
  });
};

// Utilidad para mostrar éxito
const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 3000,
    position: 'center'
  });
};

// Confirmación tipo modal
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

// Formato de fecha para mostrar al usuario
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0'); // enero = 0
  const yyyy = date.getFullYear();
  return `${dd},${mm},${yyyy}`;
};

// Procesar producto para mostrar (formatea fechas)
const parseProduct = (product: Product): Product => {
  return {
    ...product,
    entryDate: formatDate(product.entryDate),
    createdAt: formatDate(product.createdAt)
  };
};

// GET: Obtener todos los productos
export const fetchAllProducts = async (): Promise<Product[]> => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw await res.json();
    const data: Product[] = await res.json();
    return data.map(parseProduct);
  } catch (err: any) {
    await showError(err.message || 'Error al obtener productos');
    throw err;
  }
};

// GET: Obtener producto por ID
export const fetchProductById = async (id: number): Promise<Product> => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw await res.json();
    const data: Product = await res.json();
    return parseProduct(data);
  } catch (err: any) {
    await showError(err.message || 'Error al obtener producto');
    throw err;
  }
};

// Utilidad para corregir fecha "dd-MM-yyyy" → "yyyy-MM-dd"
const fixDateFormat = (input: string): string => {
  // Reemplaza comas por guiones para normalizar el separador
  const clean = input.replace(/,/g, '-'); // ejemplo: "25,06,2025" → "25-06-2025"
  const parts = clean.split('-');

  if (parts.length === 3) {
    // Detecta si ya está en formato ISO (yyyy-MM-dd)
    if (parseInt(parts[0]) > 1900) {
      return clean;
    }
    // Si viene como dd-MM-yyyy, convertirlo
    const [dd, mm, yyyy] = parts;
    return `${yyyy}-${mm}-${dd}`;
  }

  return input; // No se modifica si no tiene el formato esperado
};


// POST: Crear producto
export const createProduct = async (product: Omit<Product, 'idProduct'>): Promise<void> => {
  try {
    // 🔧 Corregir formato de fecha antes de enviarla
    const fixedProduct = {
      ...product,
      entryDate: fixDateFormat(product.entryDate),
    };

    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fixedProduct),
    });

    if (!res.ok) throw await res.json();
    await showSuccess('Producto creado correctamente');
  } catch (err: any) {
    await showError(err.message || 'Error al crear producto');
    throw err;
  }
};

// PUT: Actualizar producto
export const updateProduct = async (
  id: number,
  product: Omit<Product, 'idProduct'>
): Promise<void> => {
  try {
    const fixedProduct = {
      ...product,
      entryDate: fixDateFormat(product.entryDate),
      createdAt: fixDateFormat(product.createdAt),
    };

    console.log('[DEBUG] ID del producto:', id);
    console.log('[DEBUG] Producto original:', product);
    console.log('[DEBUG] Producto corregido (fixedProduct):', fixedProduct);
    console.log('[DEBUG] JSON enviado al backend:', JSON.stringify(fixedProduct));

    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fixedProduct),
    });

    console.log('[DEBUG] Respuesta HTTP:', res.status);

    if (!res.ok) {
      const error = await res.json();
      console.error('[ERROR] Backend respondió error:', error);
      throw error;
    }

    await showSuccess('Producto actualizado correctamente');
  } catch (err: any) {
    console.error('[ERROR] Error en updateProduct:', err);
    await showError(err.message || 'Error al actualizar producto');
    throw err;
  }
};


// DELETE: Eliminar producto
export const deleteProduct = async (id: number): Promise<void> => {
  const confirmed = await confirmAction('¿Eliminar producto?', 'Esta acción no se puede deshacer.');
  if (!confirmed) return;

  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw await res.json();
    await showSuccess('Producto eliminado correctamente');
  } catch (err: any) {
    await showError(err.message || 'Error al eliminar producto');
    throw err;
  }
};
