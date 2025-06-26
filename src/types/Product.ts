export type Product = {
  idProduct: number;
  name: string;
  details: string;
  price: number;
  stock: number;
  imageUrl: string;
  entryDate: string;     // Usualmente llega como string en formato ISO desde el backend
  createdAt: string;     // También en formato ISO (ej. "2025-06-25T13:00:00Z")
};
