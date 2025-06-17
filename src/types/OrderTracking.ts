import { User } from './User';
import { Order } from './Order';

export interface OrderTracking {
  id: number;
  order: Order;
  admin: User;
  client: User;
}
