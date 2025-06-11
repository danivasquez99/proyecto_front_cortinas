// src/types/Product.ts**
export interface Product {
  id?: number;
  name: string;
  details: string;
  price: number;
  stock: number;
  imageUrl?: string;
  entryDate: string;
}

export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  stock?: number;
}

export interface ProductWithImageRequest {
  productData: ProductFormData;
  imageFile: File;
}