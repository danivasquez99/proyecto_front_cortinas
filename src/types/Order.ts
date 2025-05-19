// src/types/Order.ts

export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  status: 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADO' | 'CANCELADO';
  createdAt: string;  
  updatedAt: string;  
  total: number;
  items: OrderItem[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
}
