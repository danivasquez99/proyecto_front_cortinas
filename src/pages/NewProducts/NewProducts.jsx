import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultLayout from "../../components/templates/DefaultLayout";
import { createProduct, createProductWithImage } from "../../services/productService";
import "bootstrap/dist/css/bootstrap.min.css";
import { formatCRC } from '../../utils/format';

const NewProducts = () => {
  const navigate = useNavigate();

  // Función para obtener la fecha de hoy en formato DD-MM-YYYY
  const getTodayDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${year}-${month}-${day}`;
  };



  // Función para obtener la fecha de hace un año
  const getMinDate = () => {
    const today = new Date();
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
    return oneYearAgo.toISOString().split('T')[0];
  };

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    entryDate: getTodayDate(), // Fecha de hoy por defecto
  });

  const [imageFile, setImageFile] = useState(null);
  const [imageError, setImageError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageError(""); // Limpiar errores previos
    setImagePreview(null); // Limpiar preview previo

    if (!file) {
      setImageFile(null);
      setImagePreview(null);
      return;
    }

    // Validar que sea una imagen
    const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp'];

    if (!validImageTypes.includes(file.type)) {
      setImageError("Por favor selecciona solo archivos de imagen (JPG, PNG, GIF, WebP, BMP)");
      e.target.value = ""; // Limpiar el input
      setImageFile(null);
      setImagePreview(null);
      return;
    }

    // Validar tamaño máximo (opcional - 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setImageError("La imagen es demasiado grande. Máximo 5MB permitido.");
      e.target.value = ""; // Limpiar el input
      setImageFile(null);
      setImagePreview(null);
      return;
    }

    // Si la validación pasa, crear el preview
    setImageFile(file);

    // Crear URL para el preview
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  // Formatear la fecha al formato DD-MM-YYYY para el backend
  const formatDate = (isoDate) => {
    const [year, month, day] = isoDate.split("-");
    return `${day}-${month}-${year}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar que la fecha no sea futura
    const selectedDate = new Date(form.entryDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999); // Permitir hasta el final del día de hoy

    if (selectedDate > today) {
      alert("La fecha de ingreso no puede ser futura. Solo se permiten fechas de hoy o anteriores.");
      return;
    }

    const productData = {
      ...form,
      entryDate: formatDate(form.entryDate),
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
    };

    try {
      if (imageFile) {
        // Crear producto con imagen
        const success = await createProductWithImage(productData, imageFile);
        if (!success) {
          return;
        }
      } else {
        // Crear producto sin imagen
        await createProduct(productData);
      }

      setForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        entryDate: getTodayDate() // Resetear a fecha de hoy
      });
      setImageFile(null);
      setImageError("");
      setImagePreview(null);
      navigate("/products/list");
    } catch (error) {
      console.error(error);
    }
  };

  const handleClear = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      entryDate: getTodayDate() // Resetear a fecha de hoy
    });
    setImageFile(null);
    setImageError("");
    setImagePreview(null);
    // Limpiar el input de archivo
    const fileInput = document.getElementById('image');
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleCancel = () => {
    navigate("/products/list");
  };

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Registrar Nuevo Producto</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Nombre del Producto</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Ej: Camisa"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">Detalles</label>
                    <input
                      type="text"
                      className="form-control"
                      id="description"
                      name="description"
                      placeholder="Ej: 100% algodón"
                      value={form.description}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">Precio</label>
                    <input
                      type="number"
                      className="form-control"
                      id="price"
                      name="price"
                      placeholder="Ej: 15000"
                      value={form.price}
                      onChange={handleChange}
                      required
                    />
                    {form.price && (
                      <div className="form-text text-success">
                        Precio Final: {formatCRC(Number(form.price))}
                      </div>
                    )}
                  </div>


                  <div className="mb-3">
                    <label htmlFor="stock" className="form-label">Cantidad en stock</label>
                    <input
                      type="number"
                      className="form-control"
                      id="stock"
                      name="stock"
                      placeholder="Ej: 25"
                      value={form.stock}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="entryDate" className="form-label">Fecha de Ingreso</label>
                    <input
                      type="date"
                      className="form-control"
                      id="entryDate"
                      name="entryDate"
                      value={form.entryDate}
                      onChange={handleChange}
                      min={getMinDate()} // Fecha mínima: hace un año
                      max={getTodayDate()} // Fecha máxima: hoy
                      required
                    />
                    <div className="form-text">
                      Solo se permiten fechas desde hace un año hasta hoy.
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">Imagen del Producto</label>
                    <input
                      type="file"
                      className="form-control"
                      id="image"
                      name="image"
                      accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/bmp"
                      onChange={handleFileChange}
                    />
                    <div className="form-text">
                      Formatos permitidos: JPG, PNG, GIF, WebP, BMP. Tamaño máximo: 5MB.
                    </div>
                    {imageError && (
                      <div className="alert alert-danger mt-2 py-2">
                        {imageError}
                      </div>
                    )}
                    {imageFile && !imageError && (
                      <div className="alert alert-success mt-2 py-2">
                        Imagen seleccionada: {imageFile.name}
                      </div>
                    )}

                    {/* Vista previa de la imagen */}
                    {imagePreview && !imageError && (
                      <div className="mt-3">
                        <label className="form-label">Vista previa:</label>
                        <div className="border rounded p-2 bg-light">
                          <img
                            src={imagePreview}
                            alt="Vista previa del producto"
                            className="img-fluid rounded shadow-sm"
                            style={{
                              maxHeight: '200px',
                              maxWidth: '100%',
                              objectFit: 'contain',
                              display: 'block',
                              margin: '0 auto'
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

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

export default NewProducts;