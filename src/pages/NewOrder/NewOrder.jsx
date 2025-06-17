import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultLayout from "../../components/templates/DefaultLayout";
import { createOrder } from "../../services/orderService";
import "bootstrap/dist/css/bootstrap.min.css";

// Hoy
const today = new Date();
const todayStr = today.toISOString().split("T")[0];

// 3 años atrás
const threeYearsAgo = new Date();
threeYearsAgo.setFullYear(today.getFullYear() - 3);
const threeYearsAgoStr = threeYearsAgo.toISOString().split("T")[0];

const NewOrder = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    status: "PENDIENTE",
    orderDate: todayStr,
    estimatedDeliveryDate: "",
    total: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.orderDate) {
      alert("Debe ingresar la fecha de orden");
      return;
    }
    if (!form.estimatedDeliveryDate) {
      alert("Debe ingresar la fecha estimada de entrega");
      return;
    }

    const orderDate = new Date(form.orderDate);
    const estimatedDate = new Date(form.estimatedDeliveryDate);

    if (isNaN(orderDate.getTime())) {
      alert("Fecha de orden inválida");
      return;
    }
    if (isNaN(estimatedDate.getTime())) {
      alert("Fecha estimada inválida");
      return;
    }

    // Validación: la fecha estimada no debe ser más de 1 año después de la fecha de orden
    const oneYearLater = new Date(orderDate);
    oneYearLater.setFullYear(orderDate.getFullYear() + 1);

    if (estimatedDate > oneYearLater) {
      alert("La fecha estimada de entrega no puede ser mayor a 1 año desde la fecha de orden.");
      return;
    }

    // Validación: no puede ser anterior
    if (estimatedDate < orderDate) {
      alert("La fecha estimada de entrega no puede ser anterior a la fecha de orden.");
      return;
    }

    // Convertir fechas a ISO
    const orderPayload = {
      status: form.status,
      orderDate: orderDate.toISOString(),
      estimatedDeliveryDate: estimatedDate.toISOString(),
      total: parseFloat(form.total),
    };

    try {
      await createOrder(orderPayload);
      setForm({
        status: "PENDIENTE",
        orderDate: todayStr,
        estimatedDeliveryDate: "",
        total: "",
      });
      navigate("/order/list");
    } catch (error) {
      console.error("Error creando orden:", error);
      alert(`Error al crear la orden: ${error.message || 'Por favor intente nuevamente'}`);
    }
  };

  const handleClear = () => {
    setForm({
      status: "PENDIENTE",
      orderDate: todayStr,
      estimatedDeliveryDate: "",
      total: "",
    });
  };

  const handleCancel = () => {
    navigate("/order/list");
  };

  // Fechas límite para fecha estimada
  const maxEstimatedDelivery = form.orderDate
    ? new Date(new Date(form.orderDate).setFullYear(new Date(form.orderDate).getFullYear() + 1))
    : null;
  const maxEstimatedDeliveryStr = maxEstimatedDelivery
    ? maxEstimatedDelivery.toISOString().split("T")[0]
    : "";

  const minEstimatedDeliveryStr = form.orderDate ? form.orderDate : "";

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Registrar Nueva Orden</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Estado */}
                  <div className="mb-3">
                    <label htmlFor="status" className="form-label">Estado</label>
                    <select
                      className="form-select"
                      id="status"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      required
                    >
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="EN PROCESO">En Proceso</option>
                      <option value="COMPLETADO">Completado</option>
                      <option value="CANCELADO">Cancelado</option>
                    </select>
                  </div>

                  {/* Fecha de Orden */}
                  <div className="mb-3">
                    <label htmlFor="orderDate" className="form-label">Fecha de Orden</label>
                    <input
                      type="date"
                      className="form-control"
                      id="orderDate"
                      name="orderDate"
                      value={form.orderDate}
                      onChange={handleChange}
                      required
                      min={threeYearsAgoStr}
                      max={todayStr}
                    />
                  </div>

                  {/* Fecha Estimada de Entrega */}
                  <div className="mb-3">
                    <label htmlFor="estimatedDeliveryDate" className="form-label">Fecha Estimada de Entrega</label>
                    <input
                      type="date"
                      className="form-control"
                      id="estimatedDeliveryDate"
                      name="estimatedDeliveryDate"
                      value={form.estimatedDeliveryDate}
                      onChange={handleChange}
                      required
                      min={minEstimatedDeliveryStr}
                      max={maxEstimatedDeliveryStr}
                      disabled={!form.orderDate}
                    />
                  </div>

                  {/* Total */}
                  <div className="mb-3">
                    <label htmlFor="total" className="form-label">Total</label>
                    <input
                      type="number"
                      className="form-control"
                      id="total"
                      name="total"
                      placeholder="Ej: 100.50"
                      value={form.total}
                      onChange={handleChange}
                      step="0.01"
                      required
                    />
                  </div>

                  {/* Botones */}
                  <div className="d-flex justify-content-between gap-2 mt-4">
                    <button type="submit" className="btn btn-primary w-100">Guardar</button>
                    <button type="button" onClick={handleClear} className="btn btn-warning w-100">Limpiar</button>
                    <button type="button" onClick={handleCancel} className="btn btn-secondary w-100">Cancelar</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default NewOrder;
