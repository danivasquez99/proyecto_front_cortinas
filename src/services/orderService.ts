import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Order } from '../types/Order';

declare function msg(options: any): void;
declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/order';

const confirmLumina = (title: string, text: string): Promise<boolean> => {
  return new Promise(async (resolve) => {
    await loadLuminaScript();
    window._luminaConfirmResolve = (ans: boolean) => {
      resolve(ans);
      delete window._luminaConfirmResolve;
    };
    msg({
      theme: 'info',
      title,
      text,
      duration: null,
      confirmBTN: true,
      confirmTXT: 'Sí',
      confirmCLICK: 'window._luminaConfirmResolve(true)',
      cancelBTN: true,
      cancelTXT: 'No',
      cancelCLICK: 'window._luminaConfirmResolve(false)',
      position: 'center',
    });
  });
};

const fixDate = (value: string): string => {
  if (!value) return '';
  const cleaned = value.replace(/,/g, '-');
  const parsed = new Date(cleaned);
  if (isNaN(parsed.getTime())) {
    console.warn('Fecha inválida recibida:', value);
    return '';
  }
  return parsed.toISOString().split('T')[0];
};

export const getAllOrders = async (): Promise<Order[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'GET',
      success: async (data: Order[]) => {
        await loadLuminaScript();
        const fixed = data.map((o) => ({
          ...o,
          orderDate: fixDate(o.orderDate),
          estimatedDeliveryDate: fixDate(o.estimatedDeliveryDate),
          createdAt: o.createdAt ? fixDate(o.createdAt) : null,
        }));
        resolve(fixed);
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al obtener órdenes: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error fetching orders: ${xhr.status}`));
      },
    });
  });
};

export const getOrderById = async (id: number): Promise<Order | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'GET',
      success: async (data: Order) => {
        await loadLuminaScript();
        const fixed = {
          ...data,
          orderDate: fixDate(data.orderDate),
          estimatedDeliveryDate: fixDate(data.estimatedDeliveryDate),
          createdAt: data.createdAt ? fixDate(data.createdAt) : null,
        };

        resolve(fixed);
      },
      error: async (xhr) => {
        await loadLuminaScript();
        if (xhr.status === 404) {
          msg({
            theme: 'error',
            title: 'No encontrada',
            text: `Orden con ID ${id} no existe`,
            duration: 4000,
            position: 'center',
          });
          resolve(null);
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error al obtener orden ${id}: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
          reject(new Error(`Error fetching order ${id}: ${xhr.status}`));
        }
      },
    });
  });
};

export const createOrder = async (order: Order): Promise<void> => {
  const confirmed = await confirmLumina('Crear orden', '¿Deseas crear la orden?');
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    const payload = {
      ...order,
      orderDate: fixDate(order.orderDate),
      estimatedDeliveryDate: fixDate(order.estimatedDeliveryDate),
    };

    $.ajax({
      url: BASE_URL,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(payload),
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 201) {
          msg({
            theme: 'success',
            title: '¡Éxito!',
            text: 'Orden creada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al crear orden: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error creating order: ${xhr.status}`));
      },
    });
  });
};

export const updateOrder = async (order: Order): Promise<void> => {
  const confirmed = await confirmLumina('Actualizar orden', '¿Deseas actualizar la orden?');
  if (!confirmed) return;

  const payload = {
    ...order,
    orderDate: fixDate(order.orderDate),
    estimatedDeliveryDate: fixDate(order.estimatedDeliveryDate),
  };

  // 🔍 LOG CRÍTICO
  console.log('🛠 Actualizando orden con payload:', payload);
  console.log('🔗 URL objetivo:', `${BASE_URL}/${order.idOrder}`);

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${order.idOrder}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(payload),
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 204) {
          msg({
            theme: 'success',
            title: '¡Actualizado!',
            text: 'Orden actualizada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al actualizar orden: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        console.error('Error actualizando orden:', xhr.responseText);
        reject(new Error(`Error updating order: ${xhr.status}`));
      },
    });
  });
};


export const deleteOrder = async (id: number): Promise<void> => {
  const confirmed = await confirmLumina('Eliminar orden', '¿Deseas eliminar esta orden?');
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'DELETE',
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 204) {
          msg({
            theme: 'success',
            title: 'Eliminada',
            text: 'Orden eliminada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          reject(new Error(`Unexpected status: ${xhr.status}`));
        }
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al eliminar orden: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error deleting order: ${xhr.status}`));
      },
    });
  });
};
