// src/types/Images.ts

export interface ProductImage {
  idImage: number;
  productId: number;
  fileName: string;
  urlPath: string;
  uploadedAt: string; // ISO string recibido desde el backend
}
