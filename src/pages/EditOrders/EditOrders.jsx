import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import { getOrderById, updateOrder } from '../../services/orderService';
import { loadLuminaScript } from '../../utils/lumina';
import 'bootstrap/dist/css/bootstrap.min.css';

// 🔧 Funciones para mostrar notificaciones con Lumina
const showError = async (text) => {
  await loadLuminaScript();
  const msg = window.msg;
  if (typeof msg !== 'function') {
    console.error('Lumina no está disponible');
    return;
  }

  msg({
    theme: 'error',
    title: 'Error',
    text,
    duration: 3000,
    position: 'center',
  });
};

const showSuccess = async (text) => {
  await loadLuminaScript();
  const msg = window.msg;
  if (typeof msg !== 'function') {
    console.error('Lumina no está disponible');
    return;
  }

  msg({
    theme: 'success',
    title: 'Éxito',
    text,
    duration: 3000,
    position: 'center',
  });
};

const EditOrders = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const orderId = parseInt(id, 10);

  const [form, setForm] = useState({
    status: '',
    orderDate: '',
    estimatedDeliveryDate: '',
    total: '',
  });

  useEffect(() => {
    if (isNaN(orderId)) {
      showError(`ID inválido: ${id}`);
      return;
    }

    const fetchOrder = async () => {
      try {
        const order = await getOrderById(orderId);
        if (!order) throw new Error('Orden no encontrada');

        setForm({
          status: order.status,
          orderDate: order.orderDate.split('T')[0],
          estimatedDeliveryDate: order.estimatedDeliveryDate.split('T')[0],
          total: order.total.toString(),
        });
      } catch (err) {
        await showError('No se pudo cargar la orden');
        navigate('/order/list');
      }
    };

    fetchOrder();
  }, [id, orderId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateDates = async () => {
    const order = new Date(form.orderDate);
    const estimated = new Date(form.estimatedDeliveryDate);
    const today = new Date();

    if (order > today) {
      await showError('La fecha de orden no puede ser futura.');
      return false;
    }

    if (estimated < order) {
      await showError('La fecha estimada no puede ser anterior a la fecha de orden.');
      return false;
    }

    const maxEstimated = new Date(order);
    maxEstimated.setFullYear(order.getFullYear() + 1);

    if (estimated > maxEstimated) {
      await showError('La fecha estimada no puede ser más de 1 año después de la fecha de orden.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!await validateDates()) return;

    const totalFloat = parseFloat(form.total);
    if (isNaN(totalFloat) || totalFloat < 0 || totalFloat > 999999.99) {
      await showError('Total debe estar entre 0 y 999999.99');
      return;
    }

    const updatedOrder = {
      idOrder: orderId,
      status: form.status,
      orderDate: form.orderDate,
      estimatedDeliveryDate: form.estimatedDeliveryDate,
      total: totalFloat,
      createdAt: null,
    };

    try {
      await updateOrder(updatedOrder);
      await showSuccess('Orden actualizada correctamente');
      navigate('/order/list');
    } catch (err) {
      await showError('Error actualizando orden');
    }
  };

  const maxEstimatedDeliveryStr = form.orderDate
    ? new Date(new Date(form.orderDate).setFullYear(new Date(form.orderDate).getFullYear() + 1))
        .toISOString()
        .split('T')[0]
    : '';

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Editar Orden</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Estado</label>
                    <select
                      className="form-select"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      required
                    >
                      <option value="">-- Selecciona estado --</option>
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="EN PROCESO">En Proceso</option>
                      <option value="COMPLETADO">Completado</option>
                      <option value="CANCELADO">Cancelado</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Fecha de Orden</label>
                    <input
                      type="date"
                      name="orderDate"
                      value={form.orderDate}
                      onChange={handleChange}
                      className="form-control"
                      required
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Fecha de Entrega Estimada</label>
                    <input
                      type="date"
                      name="estimatedDeliveryDate"
                      value={form.estimatedDeliveryDate}
                      onChange={handleChange}
                      className="form-control"
                      required
                      min={form.orderDate}
                      max={maxEstimatedDeliveryStr}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Total</label>
                    <input
                      type="number"
                      name="total"
                      value={form.total}
                      onChange={handleChange}
                      className="form-control"
                      required
                      step="0.01"
                      min="0"
                      max="999999.99"
                    />
                  </div>

                  <div className="d-flex justify-content-between gap-2 mt-4">
                    <button type="submit" className="btn btn-primary w-100">
                      Actualizar
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/order/list')}
                      className="btn btn-secondary w-100"
                    >
                      Cancelar
                    </button>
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

export default EditOrders;
