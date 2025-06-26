export type ProductImage = {
  idImage: number;
  fileName: string;
  urlPath: string;
  uploadedAt: string;     // LocalDateTime en Java → string en JSON
  productId: number;      // Extraído de `product.idProduct`
};
