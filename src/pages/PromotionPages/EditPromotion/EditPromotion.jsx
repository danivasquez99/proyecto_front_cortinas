import { React, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import { getPromotionById, updatePromotion, updatePromotionWithImage } from '../../../services/PromotionService';
import Swal from 'sweetalert2';

const EditPromotion = () => {
  const navigate = useNavigate();
  const { idPromotion } = useParams();
  const today = getTodayLocalDateString();
  const [originalStartDate, setOriginalStartDate] = useState(today);

  const [form, setForm] = useState({
    title: "",
    discount: "",
    startDate: today,
    endDate: today
  });

  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  function getTodayLocalDateString() {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;

    setForm((prev) => ({
      ...prev,
      startDate: newStartDate,
      endDate: prev.endDate < newStartDate ? newStartDate : prev.endDate,
    }));
  };


  useEffect(() => {
    console.log("ID recibido:", idPromotion);
    const loadPromotion = async () => {
      try {
        const data = await getPromotionById(Number(idPromotion));
        console.log(data);
        if (data) {
          setForm({
            title: data.title || "",
            discount: data.discount?.toString() || "",
            startDate: data.startDate || "",
            endDate: data.endDate || "",
          });
          setPreviewUrl((data.imageUrl || "") + `?v=${Date.now()}`);
          setOriginalStartDate(data.startDate);
        }
      } catch (error) {
        console.error("Error cargando la promoción:", error);
      }
    };

    if (idPromotion) {
      loadPromotion();
    }
  }, [idPromotion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file || null);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.discount < 0) {
      await Swal.fire("Error", "El descuento no puede ser un número negativo.", "error");
      return;
    }

    if (new Date(form.startDate) > new Date(form.endDate)) {
      await Swal.fire("Error", "La fecha de inicio no puede ser mayor que la fecha de finalización.", "error");
      return;
    }

    const promotionData = {
      idPromotion: Number(idPromotion),
      ...form,
      discount: parseFloat(form.discount),
    };

    try {
      if (imageFile) {
        const success = await updatePromotionWithImage(promotionData, imageFile);
        if (!success) return;
      } else {
        await updatePromotion(promotionData);
      }

      navigate("/promotions/list");
    } catch (error) {
      console.error("Error actualizando la promoción:", error);
    }
  };

  const handleCancel = () => {
    navigate("/promotions/list");
  };

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Editar Promoción</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">Título de la promoción</label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      name="title"
                      placeholder="Ej: 2x1"
                      value={form.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="discount" className="form-label">Descuento</label>
                    <input
                      type="number"
                      className="form-control"
                      id="discount"
                      name="discount"
                      placeholder="Ej: 2"
                      value={form.discount}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="startDate" className="form-label">Fecha de inicio</label>
                    <input
                      type="date"
                      className="form-control"
                      id="startDate"
                      name="startDate"
                      value={form.startDate}
                      min={originalStartDate}
                      onChange={handleStartDateChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="endDate" className="form-label">Fecha de finalización</label>
                    <input
                      type="date"
                      className="form-control"
                      id="endDate"
                      name="endDate"
                      value={form.endDate}
                      min={form.startDate || today}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">Imagen de la promoción</label>
                    <input
                      type="file"
                      className="form-control"
                      id="image"
                      name="image"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="Vista previa"
                        className="mt-2"
                        style={{ width: '100%', maxHeight: '200px', objectFit: 'contain' }}
                      />
                    )}
                  </div>

                  <div className="d-flex justify-content-between gap-2 mt-4">
                    <button type="button" onClick={handleCancel} className="btn btn-secondary w-100">Cancelar</button>
                    <button type="submit" className="btn btn-primary w-100">Actualizar</button>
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

export default EditPromotion;
