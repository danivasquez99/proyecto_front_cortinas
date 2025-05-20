// src/types/Order.ts
export interface Order {
  idOrder: number;
  status: 'PENDIENTE' | 'EN PROCESO' | 'COMPLETADO' | 'CANCELADO' | string; // permite valores no mapeados
  orderDate: string; // Date en backend → string en frontend (ISO 8601)
  estimatedDeliveryDate: string;
  total: number;
  createdAt: string;
}
export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}

