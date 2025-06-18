import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { OrderTracking } from '../types/OrderTracking'; // Asegurate de tener esta interfaz definida

declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/order-tracking';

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

// CREATE
export const createOrderTracking = async (idOrder: number, idAdmin: number, idClient: number): Promise<void> => {
  const confirmed = await confirmLumina(
    'Registrar seguimiento',
    `¿Deseas registrar el seguimiento para la orden #${idOrder}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/create`,
      method: 'POST',
      data: { idOrder, idAdmin, idClient },
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 200) {
          msg({
            theme: 'success',
            title: '¡Éxito!',
            text: 'Seguimiento de orden creado correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Respuesta inesperada del servidor: ${xhr.status}`,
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
          text: `Error al registrar seguimiento: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error creating order tracking: ${xhr.status}`));
      },
    });
  });
};

// READ ALL
export const getAllOrderTrackings = async (): Promise<OrderTracking[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: BASE_URL,
      method: 'GET',
      success: async (data) => {
        await loadLuminaScript();
        resolve(data);
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al obtener seguimientos: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error fetching order trackings: ${xhr.status}`));
      },
    });
  });
};

// READ BY ID
export const getOrderTrackingById = async (id: number): Promise<OrderTracking | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'GET',
      success: async (data) => {
        await loadLuminaScript();
        resolve(data);
      },
      error: async (xhr) => {
        await loadLuminaScript();
        if (xhr.status === 404) {
          msg({
            theme: 'error',
            title: 'No encontrado',
            text: `No se encontró seguimiento con ID ${id}`,
            duration: 4000,
            position: 'center',
          });
          resolve(null);
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error al obtener seguimiento: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
          reject(new Error(`Error fetching tracking ${id}: ${xhr.status}`));
        }
      },
    });
  });
};

// UPDATE
export const updateOrderTracking = async (id: number, tracking: OrderTracking): Promise<void> => {
  const confirmed = await confirmLumina(
    'Actualizar seguimiento',
    `¿Deseas actualizar el seguimiento #${id}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(tracking),
      success: async () => {
        await loadLuminaScript();
        msg({
          theme: 'success',
          title: '¡Actualizado!',
          text: `Seguimiento actualizado correctamente`,
          duration: 3000,
          position: 'center',
        });
        resolve();
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al actualizar seguimiento: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error updating tracking: ${xhr.status}`));
      },
    });
  });
};

// DELETE
export const deleteOrderTracking = async (id: number): Promise<void> => {
  const confirmed = await confirmLumina(
    'Eliminar seguimiento',
    `¿Estás seguro de eliminar el seguimiento #${id}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/${id}`,
      method: 'DELETE',
      success: async () => {
        await loadLuminaScript();
        msg({
          theme: 'success',
          title: '¡Eliminado!',
          text: 'Seguimiento eliminado correctamente',
          duration: 3000,
          position: 'center',
        });
        resolve();
      },
      error: async (xhr) => {
        await loadLuminaScript();
        msg({
          theme: 'error',
          title: 'Error',
          text: `Error al eliminar seguimiento: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error deleting tracking: ${xhr.status}`));
      },
    });
  });
};
