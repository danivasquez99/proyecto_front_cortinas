// src/types/OrderTrackingFull.ts
import { Order } from './Order';

export interface OrderTrackingFull {
  id: number;
  order: Order;
  adminName: string;
  clientName: string;
}
