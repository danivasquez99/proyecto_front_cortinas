// src/services/PromotiontService.ts
import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { getAuthCredentials } from './authService';
import { Promotion, PromotionFormData } from '../types/Promotion';

/*
    no se que es todo esto
*/
function withAuth(url: string): string {
  const { email, password } = getAuthCredentials();
  const qp = `?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`;
  return url + qp;
}
declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}
const { email, password } = getAuthCredentials();

/*
    Fin de lo que no entiendo cómo funciona
*/

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/promotions';

/*
    Inicio de todo tipo de mensajes:
    error, success, confirmation ...
*/

const showError = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'top-right'
  });
};

const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 2000,
    position: 'top-right'
  });
};

const confirmAction = async (title: string, text: string): Promise<boolean> => {
  await loadLuminaScript();
  return new Promise((resolve) => {
    window._luminaConfirmResolve = (ans: boolean) => {
      resolve(ans);
      delete window._luminaConfirmResolve;
    };

    msg({
      theme: 'warning',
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

export const fetchPromotions = async (): Promise<Promotion[]> => {
  try {
    const res = await fetch(`${BASE_URL}/list`);
    if (res.ok) {
      const json = await res.json();
      const rawData = Array.isArray(json) ? json : json.data;

      if (!Array.isArray(rawData)) {
        throw new Error('La respuesta del servidor no es un arreglo de promociones.');
      }

      const adaptedData = rawData.map((promotion) => ({
        ...promotion,
        id: promotion.idPromotion,
      }));

      return adaptedData;
    } else if (res.status === 204) {
      return [];
    } else {
      throw new Error(`Error ${res.status} al obtener las promociones`);
    }
  } catch (error: any) {
    await loadLuminaScript();
    if (typeof msg === 'function') {
      msg({
        theme: 'error',
        title: 'Error al cargar',
        text: error.message,
        duration: 3000,
        position: 'center',
      });
    } else {
      console.error('msg no está definido después de cargar LuminaScript');
    }
    return [];
  }
};

export const getPromotionById = async (idPromotion: number): Promise<Promotion | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/getById?promotionId=${idPromotion}`,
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
            title: 'Error',
            text: `Promoción ${idPromotion} no encontrada`,
            duration: 4000,
            position: 'center',
          });
          resolve(null);
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error al obtener la promoción ${idPromotion}: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
          reject(new Error(`Error fetching promotion ${idPromotion}: ${xhr.status}`));
        }
      },
    });
  });
};

export const createPromotion = async (promotion: Promotion): Promise<void> => {
    
  if (!(await confirmAction('¿Crear promoción?', `¿Deseas crear "${promotion.title}"?`))) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/create`,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(promotion),
      success: async (_d, _s, xhr) => {
        if (xhr.status === 201) { await showSuccess('Promoción creada'); resolve(); }
        else { await showError(`Error inesperado: ${xhr.status}`); reject(xhr); }
      },
      error: async (xhr) => { await showError(`Error al crear: ${xhr.status}`); reject(xhr); }
    });
  });
};

export const createPromotionWithImage = async (
  promotionData: PromotionFormData,
  imageFile: File
): Promise<boolean> => {
  try {

    const formData = new FormData();
    formData.append('title', promotionData.title);
    formData.append('discount', promotionData.discount.toString());
    formData.append('startDate', promotionData.startDate);
    formData.append('endDate', promotionData.endDate);
    
    formData.append('image', imageFile);
    
    return new Promise((resolve) => {
      $.ajax({
        url: `${BASE_URL}/create/with-image`,
        type: 'POST',
        data: formData,
        processData: false, 
        contentType: false,
        success: async function() {
          await showSuccess('Promoción creado exitosamente');
          resolve(true);
        },
        error: async function(jqXHR) {
          console.error('Error al crear la promoción con imagen:', jqXHR.responseText);
          await showError(`Error al crear promoción: ${jqXHR.status} ${jqXHR.statusText}`);
          resolve(false);
        }
      });
    });
  } catch (error) {
    console.error('Error al crear la promoción con imagen:', error);
    await showError('Error en la conexión. Intente nuevamente.');
    return false;
  }
};

export const deletePromotion = async (idPromotion: number): Promise<void> => {

  if (!(await confirmAction('¿Eliminar promoción?', `¿Eliminar ID ${idPromotion}?`))) return;
  
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/delete?promotionId=${idPromotion}`,
      method: 'DELETE',
      success: async (_d, _s, xhr) => {
        if (Math.floor(xhr.status / 100) === 2) { 
          await showSuccess('Promoción eliminada'); resolve(); 
        }else { 
          await showError(`Error inesperado: ${xhr.status}`); reject(xhr); 
        }
      },
      error: async (xhr) => { await showError(`Error al eliminar: ${xhr.status}`); reject(xhr); }
    });
  });
};

export const updatePromotion = async (promotion: Promotion): Promise<void> => {
  const confirmed = await confirmLumina(
    'Actualizar promoción',
    `¿Deseas actualizar la promoción ID ${promotion.idPromotion}?`
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/update?promotionId=${promotion.idPromotion}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(promotion),
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status === 204) {
          msg({
            theme: 'success',
            title: '¡Éxito!',
            text: 'Promoción actualizada correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error inesperado al actualizar la promoción: ${xhr.status}`,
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
          text: `Error al actualizar la promoción: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error updating promotion ${promotion.idPromotion}: ${xhr.status}`));
      },
    });
  });
};

export const updatePromotionWithImage = async (
  promotionData: any, // o PromotionFormData extendido con idPromotion
  imageFile: File | null
): Promise<boolean> => {
  try {
    const formData = new FormData();
    formData.append('idPromotion', promotionData.idPromotion.toString());
    formData.append('title', promotionData.title);
    formData.append('discount', promotionData.discount.toString());
    formData.append('startDate', promotionData.startDate);
    formData.append('endDate', promotionData.endDate);

    if (imageFile) {
      formData.append('image', imageFile);
    }

    return new Promise((resolve) => {
      $.ajax({
        url: `${BASE_URL}/update/with-image`,
        type: 'PUT',
        data: formData,
        processData: false,
        contentType: false,
        success: async function () {
          await showSuccess('Promoción actualizada exitosamente');
          resolve(true);
        },
        error: async function (jqXHR) {
          console.error('Error al actualizar la promoción con imagen:', jqXHR.responseText);
          await showError(`Error al actualizar promoción: ${jqXHR.status} ${jqXHR.statusText}`);
          resolve(false);
        },
      });
    });
  } catch (error) {
    console.error('Error al actualizar la promoción con imagen:', error);
    await showError('Error en la conexión. Intente nuevamente.');
    return false;
  }
};

