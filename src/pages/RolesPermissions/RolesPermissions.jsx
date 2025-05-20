import React, { useEffect, useState } from "react";
import DefaultLayout from "../../components/templates/DefaultLayout";
import {
  getAllRoles,
  createRole,
  getAllPermissions,
  getPermissionsByRole,
  updateRolePermissions
} from "../../services/rolePermissionService";

const actions = ["view", "create", "update", "delete"];

// Función para parsear permisos y obtener módulo y acción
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

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const rolesData = await getAllRoles();
    const permsData = await getAllPermissions();

    const parsedPerms = parsePermissions(permsData);

    console.log("Roles cargados:", rolesData);
    console.log("Permisos totales:", parsedPerms);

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

    console.log(`Permisos del rol ${role.name}:`, rolePerms);
    console.log("Todos los permisos:", allPerms);

    setPermissions(allPerms);

    const checkedMap = {};
    allPerms.forEach(p => {
      checkedMap[`${p.module}_${p.action}`] = rolePerms.some(rp => rp.id === p.id);
    });

    console.log("Mapa checked generado:", checkedMap);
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
    alert("Error updating permissions: " + (error.message || error));
  }
};

  const handleCreateRole = async (e) => {
    e.preventDefault();
    if (!newRoleName.trim()) return;
    await createRole(newRoleName.trim());
    setNewRoleName("");
    loadData();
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
                <li key={role.id} className="list-group-item">
                  <button className="btn btn-link" onClick={() => handleRoleSelect(role)}>
                    {role.name}
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={handleCreateRole} className="d-flex">
              <input
                type="text"
                className="form-control"
                placeholder="Nuevo rol"
                value={newRoleName}
                onChange={e => setNewRoleName(e.target.value)}
              />
              <button className="btn btn-success ms-2" type="submit">Crear</button>
            </form>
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
                            console.log({module, action, perm, checkedKey: `${module}_${action}`, checkedValue: checked[`${module}_${action}`]});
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
