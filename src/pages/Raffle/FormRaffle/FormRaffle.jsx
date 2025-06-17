import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DefaultLayout from "../../../components/templates/DefaultLayout";
import {
  getAllRaffles,
  createRaffle,
  updateRaffle,
  deleteRaffle,
  getRaffleById,
} from "../../../services/raffleService";

const initialForm = {
  title: "",
  description: "",
  conditions: "",
  raffledate: "",
  status: "",
  imageurl: "",
};

const FormRaffle = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setLoading(true);
      getRaffleById(id)
        .then((data) => {
          setForm(data);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Asignar valores por defecto si están vacíos
  const formToSend = {
    ...form,
    imageurl: form.imageurl.trim() === "" ? "Sin foto" : form.imageurl,
    description: form.description.trim() === "" ? "Sin descripción" : form.description,
    conditions: form.conditions.trim() === "" ? "Sin condiciones" : form.conditions,
  };

    if (id) {
      await updateRaffle(id, formToSend);
    } else {
      await createRaffle(formToSend);
    }
    navigate("/raffles/list");
  };

  const handleCancel = () => {
    navigate("/raffles/list");
  };

  if (loading) {
    return (
      <DefaultLayout>
        <div className="container mt-5">Cargando sorteo...</div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <h2>{id ? "Editar Sorteo" : "Agregar Sorteo"}</h2>
        <form onSubmit={handleSubmit} className="mb-4">
          <input
            type="text"
            name="title"
            placeholder="Título"
            value={form.title}
            onChange={handleChange}
            className="form-control mb-2"
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Descripción"
            value={form.description}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="text"
            name="conditions"
            placeholder="Condiciones"
            value={form.conditions}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <input
            type="date"
            name="raffledate"
            placeholder="Fecha del sorteo"
            value={form.raffledate}
            min={new Date().toISOString().split('T')[0]} // Solo permite hoy o fechas futuras
            onChange={handleChange}
            className="form-control mb-2"
            required
          />
          <select
           name="status"
           value={form.status}
           onChange={handleChange}
           className="form-control mb-2"
           required
          >
          <option value="">Seleccione estado</option>
          <option value="Abierto">Abierto</option>
          <option value="Cerrado">Cerrado</option>
          <option value="Terminado">Terminado</option>
          </select>
          <input
            type="text"
            name="imageurl"
            placeholder="URL de imagen"
            value={form.imageurl}
            onChange={handleChange}
            className="form-control mb-2"
          />
          <button className="btn btn-primary" type="submit">
            {id ? "Actualizar" : "Agregar"}
          </button>
          <button
            className="btn btn-secondary ms-2"
            type="button"
            onClick={handleCancel}
          >
            Cancelar
          </button>
        </form>
      </div>
    </DefaultLayout>
  );
};

export default FormRaffle;