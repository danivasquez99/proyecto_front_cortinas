import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultLayout from "../../../components/templates/DefaultLayout";
import {
  getAllRaffles,
  createRaffle,
  updateRaffle,
  deleteRaffle,
  getRaffleById,
} from "../../../services/raffleService";
import { getUser } from "../../../services/AuthenticationService";

const ListRaffles = () => {
  const [raffles, setRaffles] = useState([]);
  const navigate = useNavigate();
  const currentUser = getUser();
  const isAdmin = currentUser?.role === 'admin';

  const loadRaffles = async () => {
    const data = await getAllRaffles();
    setRaffles(data);
  };

  useEffect(() => {
    loadRaffles();
  }, []);

  const handleDelete = async (id) => {
    await deleteRaffle(id);
    loadRaffles();
  };

  return (
    <DefaultLayout>
      <div className="container py-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <h1 className="h3 m-0">Lista de Sorteos</h1>
          {isAdmin && (
            <button
              type="button"
              className="btn btn-primary px-4"
              style={{ minWidth: "200px" }}
              onClick={() => navigate("/raffles/new")}
            >
              <i className="bi bi-plus-lg me-2" />
              Agregar Sorteo
            </button>
          )}
        </div>
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Título</th>
                <th>Descripción</th>
                <th>Condiciones</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Imagen</th>
                {isAdmin && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {raffles.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 8 : 7} className="text-center">
                    No hay sorteos registrados.
                  </td>
                </tr>
              ) : (
                raffles.map((r, idx) => (
                  <tr key={r.id}>
                    <td>{idx + 1}</td>
                    <td>{r.title}</td>
                    <td>{r.description || "Sin descripción"}</td>
                    <td>{r.conditions || "Sin condiciones"}</td>
                    <td>{r.raffledate}</td>
                    <td>{r.status}</td>
                    <td>
                      {r.imageurl && r.imageurl !== "Sin foto" ? (
                        <img
                          src={r.imageurl}
                          alt={r.title}
                          style={{ maxWidth: 60, maxHeight: 60, objectFit: "cover" }}
                        />
                      ) : (
                        "Sin imagen"
                      )}
                    </td>
                    {isAdmin && (
                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => navigate(`/raffles/edit/${r.id}`)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(r.id)}
                        >
                          Eliminar
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ListRaffles;