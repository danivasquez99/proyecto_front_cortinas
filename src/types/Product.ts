// src/types/Product.ts**
export interface Product {
  id: number;
  name: string;
  details: string;
  price: number;
  stock: number;
  imageUrl: string;
  entryDate: string; // ISO date
}
