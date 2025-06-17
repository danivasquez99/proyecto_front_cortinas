import { getOrderTrackingById } from '../services/OrderTracking';
import { getUserByIdService } from '../services/User_Services';
import { getOrderById } from '../services/orderService';
import { OrderTrackingFull } from '../types/OrderTrackingFull';

export const getOrderTrackingFullById = async (id: number): Promise<OrderTrackingFull | null> => {
  const tracking = await getOrderTrackingById(id);
  if (!tracking) return null;

  try {
    const [order, admin, client] = await Promise.all([
      getOrderById(tracking.order?.idOrder),
      getUserByIdService(tracking.admin?.idUser),
      getUserByIdService(tracking.client?.idUser),
    ]);

    if (!order || !admin || !client) {
      throw new Error('No se pudieron obtener todos los datos relacionados');
    }

    return {
      id: tracking.id,
      order,
      adminName: admin.name,
      clientName: client.name,
    };
  } catch (error) {
    console.error('Error al construir el OrderTrackingFull:', error);
    return null;
  }
};
