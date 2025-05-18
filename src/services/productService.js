// src/services/productService.js

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/products';

/**
 * Obtiene todos los productos.
 */
export const getAllProducts = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`Error fetching products: ${res.status}`);
  return res.json();
};

/**
 * Obtiene un solo producto por su ID.
 */
export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Error fetching product ${id}: ${res.status}`);
  return res.json();
};

/**
 * Crea un nuevo producto.
 * @param {{ name, details, price, stock, imageUrl, entryDate }} product
 */
export const createProduct = async (product) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (res.status !== 201) {
    throw new Error(`Error creating product: ${res.status}`);
  }
};

/**
 * Actualiza un producto existente.
 * @param {{ id, name, details, price, stock, imageUrl, entryDate }} product
 */
export const updateProduct = async (product) => {
  const res = await fetch(`${BASE_URL}/${product.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (res.status !== 204) {
    throw new Error(`Error updating product ${product.id}: ${res.status}`);
  }
};

/**
 * Elimina un producto por su ID.
 */
export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (res.status !== 204) {
    throw new Error(`Error deleting product ${id}: ${res.status}`);
  }
};
