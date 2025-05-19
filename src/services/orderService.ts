import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Order } from '../types/Order';

// Declaración global de msg cargado por Lumina
declare function msg(options: any): void;
declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/order';

/**
 * Muestra un confirm Lumina y espera la respuesta del usuario.
 */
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

export const getAllOrders = async (): Promise<Order[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'GET',
      success: async (data) => {
        await loadLuminaScript();
        msg({
          theme: 'success',
          title: '¡Éxito!',
          text: 'Órdenes cargadas correctamente',
          duration: 3000,
          position: 'center',
        });
        resolve(data);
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
      success: async (data) => {
        await loadLuminaScript();
        msg({
          theme: 'success',
          title: '¡Éxito!',
          text: `Orden ${id} obtenida`,
          duration: 3000,
          position: 'center',
        });
        resolve(data);
      },
      error: async (xhr) => {
        await loadLuminaScript();
        if (xhr.status === 404) {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Orden ${id} no encontrada`,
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
  const confirmed = await confirmLumina(
    'Crear orden',
    `¿Deseas crear la orden para el cliente "${order.customerName}"?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(order),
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
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error inesperado al crear orden: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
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
  const confirmed = await confirmLumina(
    'Actualizar orden',
    `¿Deseas actualizar la orden ID ${order.id}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${order.id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(order),
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 204) {
          msg({
            theme: 'success',
            title: '¡Éxito!',
            text: 'Orden actualizada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error inesperado al actualizar orden: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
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
        reject(new Error(`Error updating order ${order.id}: ${xhr.status}`));
      },
    });
  });
};

export const deleteOrder = async (id: number): Promise<void> => {
  const confirmed = await confirmLumina(
    'Eliminar orden',
    `¿Estás seguro de que deseas eliminar la orden con ID ${id}?`
  );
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
            title: '¡Éxito!',
            text: 'Orden eliminada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error inesperado al eliminar orden: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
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
        reject(new Error(`Error deleting order ${id}: ${xhr.status}`));
      },
    });
  });
};
