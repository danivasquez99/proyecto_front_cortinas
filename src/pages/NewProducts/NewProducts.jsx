import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultLayout from "../../components/templates/DefaultLayout";
import { createProduct, createProductWithImage } from "../../services/productService";
import "bootstrap/dist/css/bootstrap.min.css";

const NewProducts = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",  // Cambié "details" a "description" para que coincida con createProductWithImage
    price: "",
    stock: "",
    entryDate: "",
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
    };

    try {
      if (imageFile) {
        // Crear producto con imagen
        const success = await createProductWithImage(productData, imageFile);
        if (!success) {
          // Aquí puedes manejar el error si quieres
          return;
        }
      } else {
        // Crear producto sin imagen
        await createProduct(productData);
      }

      setForm({ name: "", description: "", price: "", stock: "", entryDate: "" });
      setImageFile(null);
      navigate("/products/list");
    } catch (error) {
      console.error(error);
    }
  };

  const handleClear = () => {
    setForm({ name: "", description: "", price: "", stock: "", entryDate: "" });
    setImageFile(null);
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
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">Imagen del Producto</label>
                    <input
                      type="file"
                      className="form-control"
                      id="image"
                      name="image"
                      accept="image/*"
                      onChange={handleFileChange}
                    />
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
