// File: src/components/molecules/ProductCard/productCardLogic.ts

/** Clases CSS siempre con imagen */
export const getCardClassNames = (): string => 'card hasImage';

/** Formatea precio */
export const formatPrice = (price: number): string =>
  price.toFixed(2);

/** Formatea fecha ISO */
export const formatDate = (isoDate: string): string =>
  new Date(isoDate).toLocaleDateString();

/** Retorna la URL para agregar un producto por ID */
export const getProductLink = (productId: number): string =>
  `http://localhost:3000/products/add/${productId}`;
