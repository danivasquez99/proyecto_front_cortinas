import React, { useEffect, useState } from "react";
import DefaultLayout from "../../components/templates/DefaultLayout";
import Swal from "sweetalert2";
import {
  getAllRoles,
  createRole,
  getAllPermissions,
  getPermissionsByRole,
  updateRolePermissions,
  updateRole,
  deleteRole,
  createPermission,
  updatePermission,
  deletePermission
} from "../../services/rolePermissionService";

const showError = (msg) => {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: msg,
    confirmButtonColor: "#d33"
  });
};

const actions = ["view", "create", "update", "delete"];

const parsePermissions = (perms = []) =>
  perms
    .map(p => {
      if (!p.name || !p.name.includes("_")) return null;
      const [module, actionRaw] = p.name.split("_");
      return {
        ...p,
        module,
        action: actionRaw.toLowerCase()
      };
    })
    .filter(Boolean);

const RolesPermissions = () => {
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [checked, setChecked] = useState({});
  const [newRoleName, setNewRoleName] = useState("");
  const [editingRole, setEditingRole] = useState(null);
  const [editRoleName, setEditRoleName] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const rolesData = await getAllRoles();
    const permsData = await getAllPermissions();
    const parsedPerms = parsePermissions(permsData);
    setRoles(rolesData);
    setPermissions(parsedPerms);
  };

  const handleRoleSelect = async (role) => {
    setSelectedRole(role);

    const [rolePermsRaw, allPermsRaw] = await Promise.all([
      getPermissionsByRole(role.id),
      getAllPermissions()
    ]);

    const rolePerms = parsePermissions(rolePermsRaw || []);
    const allPerms = parsePermissions(allPermsRaw || []);

    setPermissions(allPerms);

    const checkedMap = {};
    allPerms.forEach(p => {
      checkedMap[`${p.module}_${p.action}`] = rolePerms.some(rp => rp.id === p.id);
    });

    setChecked(checkedMap);
  };

  const handleCheck = (module, action) => {
    setChecked(prev => ({
      ...prev,
      [`${module}_${action}`]: !prev[`${module}_${action}`]
    }));
  };

  const handleSave = async () => {
    if (!selectedRole) return;

    const selectedPermissionIds = permissions
      .filter(p => checked[`${p.module}_${p.action}`])
      .map(p => p.id);

    try {
      await updateRolePermissions(selectedRole.id, selectedPermissionIds);
      await loadData();
      setSelectedRole(null);
    } catch (error) {
      console.error("Error updating permissions:", error);
      showError("Error updating permissions: " + (error.message || error));
    }
  };

  // Roles
  const handleCreateRole = async (e) => {
    e.preventDefault();
    const exists = roles.some(r => r.name.trim().toLowerCase() === newRoleName.trim().toLowerCase());
    if (exists) {
      showError("Ya existe un rol con ese nombre.");
      return;
    }
    await createRole(newRoleName.trim());
    setNewRoleName("");
    loadData();
  };

  const handleEditRole = (role) => {
    setEditingRole(role);
    setEditRoleName(role.name);
  };

  const handleUpdateRole = async (e) => {
    e.preventDefault();
    const exists = roles.some(
      r => r.name.trim().toLowerCase() === editRoleName.trim().toLowerCase() && r.id !== editingRole.id
    );
    if (exists) {
      showError("Ya existe un rol con ese nombre.");
      return;
    }
    await updateRole(editingRole.id, editRoleName.trim());
    setEditingRole(null);
    setEditRoleName("");
    const rolesData = await getAllRoles();
    setRoles(rolesData);
    const updatedRole = rolesData.find(r => r.id === editingRole.id);
    if (updatedRole) {
      setSelectedRole(updatedRole);
      await handleRoleSelect(updatedRole);
    }
  };

  const handleDeleteRole = async (role) => {
    await deleteRole(role.id);
    if (selectedRole && selectedRole.id === role.id) setSelectedRole(null);
    await loadData();
  };

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <h2>Gestión de Roles y Permisos</h2>
        <div className="row">
          <div className="col-md-4">
            <h4>Roles</h4>
            <ul className="list-group mb-3">
              {roles.map(role => (
                <li key={role.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <button className="btn btn-link p-0 me-2" onClick={() => handleRoleSelect(role)}>
                      {role.name}
                    </button>
                  </span>
                  <span>
                    <button className="btn btn-sm btn-warning me-1" onClick={() => handleEditRole(role)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDeleteRole(role)}>Eliminar</button>
                  </span>
                </li>
              ))}
            </ul>
            {editingRole ? (
              <form onSubmit={handleUpdateRole} className="d-flex mb-3">
                <input
                  type="text"
                  className="form-control"
                  value={editRoleName}
                  onChange={e => setEditRoleName(e.target.value)}
                  placeholder="Editar nombre del rol"
                  required
                />
                <button className="btn btn-success ms-2" type="submit">Guardar</button>
                <button className="btn btn-secondary ms-2" type="button" onClick={() => setEditingRole(null)}>Cancelar</button>
              </form>
            ) : (
              <form onSubmit={handleCreateRole} className="d-flex">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nuevo rol"
                  value={newRoleName}
                  onChange={e => setNewRoleName(e.target.value)}
                  required
                />
                <button className="btn btn-success ms-2" type="submit">Crear</button>
              </form>
            )}
            
          </div>

          <div className="col-md-8">
            {selectedRole && (
              <>
                <h4>Permisos para: {selectedRole.name}</h4>

                {permissions.length === 0 ? (
                  <div className="alert alert-warning">
                    Este rol no tiene permisos asignados.
                  </div>
                ) : (
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Módulo</th>
                        {actions.map(a => <th key={a}>{a}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {[...new Set(permissions.map(p => p.module))].map(module => (
                        <tr key={module}>
                          <td>{module}</td>
                          {actions.map(action => {
                            const perm = permissions.find(
                              p => p.module === module && p.action === action
                            );
                            return (
                              <td key={`${module}_${action}`}>
                                {perm ? (
                                  <input
                                    type="checkbox"
                                    checked={checked[`${module}_${action}`] || false}
                                    onChange={() => handleCheck(module, action)}
                                  />
                                ) : null}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                <button className="btn btn-primary" onClick={handleSave}>Guardar cambios</button>
              </>
            )}
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default RolesPermissions;