import $ from 'jquery';
import { loadLuminaScript } from '../utils/lumina';
import { Role } from '../types/Role';
import { Permission } from '../types/Permission';

declare function msg(options: any): void;

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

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

// Obtener todos los roles
export const getAllRoles = async (): Promise<Role[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/roles`,
      method: 'GET',
      success: (data: Role[]) => resolve(data),
      error: async (xhr) => {
        await showError(`Error al obtener roles: ${xhr.status}`);
        reject(new Error(`Error fetching roles: ${xhr.status}`));
      }
    });
  });
};

// Crear un nuevo rol
export const createRole = async (name: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/roles`,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ name }),
      success: async () => {
        await showSuccess('Rol creado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al crear rol: ${xhr.status}`);
        reject(new Error(`Error creating role: ${xhr.status}`));
      }
    });
  });
};

// Obtener todos los permisos
export const getAllPermissions = async (): Promise<Permission[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/permissions`,
      method: 'GET',
      success: (data: Permission[]) => resolve(data),
      error: async (xhr) => {
        await showError(`Error al obtener permisos: ${xhr.status}`);
        reject(new Error(`Error fetching permissions: ${xhr.status}`));
      }
    });
  });
};

// Obtener permisos asignados a un rol (detallados)
export const getPermissionsByRole = async (roleId: number): Promise<Permission[]> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/role-permissions/role/${roleId}/permissions`,
      method: 'GET',
      success: (data: Permission[]) => resolve(data),
      error: async (xhr) => {
        await showError(`Error al obtener permisos del rol: ${xhr.status}`);
        reject(new Error(`Error fetching role permissions: ${xhr.status}`));
      }
    });
  });
};

// Asignar permisos a un rol (sobrescribe todos)
export const updateRolePermissions = async (roleId: number, permissionIds: number[]): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Actualizar permisos?',
    '¿Deseas actualizar los permisos de este rol?'
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/roles/${roleId}/permissions`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(permissionIds),
      success: async () => {
        await showSuccess('Permisos actualizados correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al actualizar permisos: ${xhr.status}`);
        reject(new Error(`Error updating permissions: ${xhr.status}`));
      }
    });
  });
};

// Editar un rol
export const updateRole = async (id: number, name: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/roles/${id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify({ name }),
      success: async () => {
        await showSuccess('Rol actualizado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al actualizar rol: ${xhr.status}`);
        reject(new Error(`Error updating role: ${xhr.status}`));
      }
    });
  });
};

// Eliminar un rol
export const deleteRole = async (id: number): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Eliminar rol?',
    '¿Deseas eliminar este rol? Esta acción no se puede deshacer.'
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/roles/${id}`,
      method: 'DELETE',
      success: async () => {
        await showSuccess('Rol eliminado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al eliminar rol: ${xhr.status}`);
        reject(new Error(`Error deleting role: ${xhr.status}`));
      }
    });
  });
};

// Crear un nuevo permiso
export const createPermission = async (name: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/permissions`,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ name }),
      success: async () => {
        await showSuccess('Permiso creado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al crear permiso: ${xhr.status}`);
        reject(new Error(`Error creating permission: ${xhr.status}`));
      }
    });
  });
};

// Editar un permiso
export const updatePermission = async (id: number, name: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/permissions/${id}`,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify({ name }),
      success: async () => {
        await showSuccess('Permiso actualizado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al actualizar permiso: ${xhr.status}`);
        reject(new Error(`Error updating permission: ${xhr.status}`));
      }
    });
  });
};

// Eliminar un permiso
export const deletePermission = async (id: number): Promise<void> => {
  const confirmed = await confirmAction(
    '¿Eliminar permiso?',
    '¿Deseas eliminar este permiso? Esta acción no se puede deshacer.'
  );
  if (!confirmed) return;

  return new Promise((resolve, reject) => {
    $.ajax({
      url: `${BASE_URL}/permissions/${id}`,
      method: 'DELETE',
      success: async () => {
        await showSuccess('Permiso eliminado correctamente');
        resolve();
      },
      error: async (xhr) => {
        await showError(`Error al eliminar permiso: ${xhr.status}`);
        reject(new Error(`Error deleting permission: ${xhr.status}`));
      }
    });
  });
};