// src/types/Order.ts
export interface Order {
  idOrder: number;
  status: 'PENDIENTE' | 'EN PROCESO' | 'COMPLETADO' | 'CANCELADO' | string;
  orderDate: string;
  estimatedDeliveryDate: string;
  total: number;
  createdAt: string | null; // ← esto permite que no reviente si viene null
}


