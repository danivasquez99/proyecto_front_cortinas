import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { User, UserFormData } from '../types/User';
import Swal from 'sweetalert2';

declare function msg(options: any): void;

declare global {
  interface Window {
    _luminaConfirmResolve?: (ans: boolean) => void;
  }
}

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/users';

const showError = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'top-right',
  });
};

const showSuccess = async (text: string) => {
  await loadLuminaScript();
  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 2000,
    position: 'top-right',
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

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const res = await fetch(`${BASE_URL}/list`);
    if (res.ok) {
      const json = await res.json();
      const rawData = Array.isArray(json) ? json : json.data;

      if (!Array.isArray(rawData)) {
        throw new Error('La respuesta del servidor no es un arreglo de usuarios.');
      }

      const adaptedData = rawData.map((user) => ({
        ...user,
        id: user.idUser,
      }));

      return adaptedData;
    } else if (res.status === 204) {
      return [];
    } else {
      throw new Error(`Error ${res.status} al obtener los usuarios`);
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

export const getUserById = async (idUser: number | undefined): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/getById?userId=${idUser}`,
      method: 'GET',
      success: async (data) => {
        await loadLuminaScript();

        resolve(data);
      },
      error: async (xhr) => {
        if (xhr.status === 404) {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Usuario ${idUser} no encontrada`,
            duration: 4000,
            position: 'center',
          });
          resolve(null);
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error al obtener el usuario ${idUser}: ${xhr.status}`,
            duration: 4000,
            position: 'center',
          });
          reject(new Error(`Error fetching user ${idUser}: ${xhr.status}`));
        }
      },
    });
  });
};

export const createUser = async (user: User): Promise<boolean> => {
  if (!(await confirmAction('¿Crear usuario?', `¿Deseas registrar a "${user.name}"?`))) return false;

  return new Promise((resolve) => {
    $.ajax({
      url: `${BASE_URL}/insert`,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(user),
      success: async (_d, _s, xhr) => {
        if (xhr.status === 200) {
          await showSuccess('Usuario registrado correctamente');
          resolve(true);
        } else {
          await showError(`Error inesperado: ${xhr.status}`);
          resolve(false);
        }
      },
      error: async (xhr) => {
        await showError(`Error al registrar usuario: ${xhr.status}`);
        resolve(false);
      },
    });
  });
};

export const createUserWithImage = async (
  userData: UserFormData,
  imageFile: File
): Promise<boolean> => {
  try {

    const formData = new FormData();
    formData.append('name', userData.name);
    formData.append('birthdate', userData.birthdate);
    formData.append('email', userData.email);
    formData.append('password', userData.password);


    formData.append('image', imageFile);

    return new Promise((resolve) => {
      $.ajax({
        url: `${BASE_URL}/create/with-image`,
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: async function () {
          await showSuccess('Usuario creado exitosamente');
          resolve(true);
        },
        error: async function (jqXHR) {
          console.error('Error al crear el usuario con imagen:', jqXHR.responseText);
          await showError(`Error al crear usuario: ${jqXHR.status} ${jqXHR.statusText}`);
          resolve(false);
        }
      });
    });
  } catch (error) {
    console.error('Error al crear el usuario con imagen:', error);
    await showError('Error en la conexión. Intente nuevamente.');
    return false;
  }
};

export const deleteUser = async (idUser: number): Promise<void> => {
  try {
    const resGet = await fetch(`${BASE_URL}/getById?userId=${idUser}`);
    if (!resGet.ok) {
      await Swal.fire('Error', `No se pudo obtener el usuario con ID ${idUser}`, 'error');
      return;
    }

    const user: User = await resGet.json();

    const result = await Swal.fire({
      title: `¿Eliminar a "${user.name}"?`,
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    });

    if (!result.isConfirmed) return;

    const res = await fetch(`${BASE_URL}/delete?userId=${idUser}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      throw new Error(`Error ${res.status} al eliminar el usuario`);
    }

    await Swal.fire('¡Eliminado!', `"${user.name}" fue eliminado correctamente.`, 'success');
  } catch (error) {
    console.error(error);
    await Swal.fire('Error', 'Ocurrió un problema al eliminar el usuario.', 'error');
  }
};

export const updateUser = async (user: User): Promise<void> => {
  const confirmed = await confirmLumina(
    'Actualizar usuario',
    `¿Deseas actualizar el usuario ${user.name}?`
  );
  if (!confirmed) return;

  if (!user.password || user.password.trim() === '') {
    delete user.password;
  }

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/update?userId=${user.idUser}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(user),
      success: async (_data, _textStatus, xhr) => {
        await loadLuminaScript();
        if (xhr.status >= 200 && xhr.status < 300) {
          msg({
            theme: 'success',
            title: '¡Éxito!',
            text: 'Usuario actualizado correctamente',
            duration: 3000,
            position: 'center',
          });
          resolve();
        } else {
          msg({
            theme: 'error',
            title: 'Error',
            text: `Error inesperado al actualizar el usuario: ${xhr.status}`,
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
          text: `Error al actualizar el usuario: ${xhr.status}`,
          duration: 4000,
          position: 'center',
        });
        reject(new Error(`Error updating user ${user.idUser}: ${xhr.status}`));
      },
    });
  });
};


export const updateUserWithImage = async (
  userData: any,
  imageFile: File | null
): Promise<boolean> => {
  try {
    const formData = new FormData();
    formData.append('idUser', userData.idUser.toString());
    formData.append('name', userData.name);
    formData.append('birthdate', userData.birthdate);
    formData.append('email', userData.email);

    if (userData.password) {
      formData.append('password', userData.password);
    }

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
          await showSuccess('Usuario actualizado exitosamente');
          resolve(true);
        },
        error: async function (jqXHR) {
          console.error('Error al actualizar el usuario con imagen:', jqXHR.responseText);
          await showError(`Error al actualizar usuario: ${jqXHR.status} ${jqXHR.statusText}`);
          resolve(false);
        },
      });
    });
  } catch (error) {
    console.error('Error al actualizar el usuario con imagen:', error);
    await showError('Error en la conexión. Intente nuevamente.');
    return false;
  }
};

export const checkEmailExists = async (email: string): Promise<boolean> => {
  try {
    const response = await fetch(`${BASE_URL}/existsByEmail?email=${encodeURIComponent(email)}`);
    if (!response.ok) throw new Error(`Error al validar el correo: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error verificando correo existente:", error);
    return false; // para no bloquear en caso de error
  }
};

