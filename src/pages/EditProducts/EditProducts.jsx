import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DefaultLayout from "../../components/templates/DefaultLayout";
import { updateProductWithImageFlow } from "../../flows/productImageFlow";
import { fetchProductById } from "../../services/productService";
import { fixToISODate } from "../../utils/dateUtils";
import { loadLuminaScript } from "../../utils/lumina";
import "bootstrap/dist/css/bootstrap.min.css";

// Función para mostrar errores y éxitos
const showLumina = async (theme, title, text) => {
  await loadLuminaScript();
  const msg = window.msg;
  if (typeof msg === "function") {
    msg({ theme, title, text, duration: 3000, position: "center" });
  } else {
 
  }
};

const EditProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const getTodayDate = () => new Date().toISOString().split("T")[0];

  const getMinDate = () => {
    const today = new Date();
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
    return oneYearAgo.toISOString().split("T")[0];
  };

  const [form, setForm] = useState({
    name: "",
    details: "",
    price: "",
    stock: "",
    entryDate: getTodayDate(),
    imageUrl: "",
  });

  const [originalProduct, setOriginalProduct] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageError, setImageError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const product = await fetchProductById(parseInt(id, 10));
        const cleanedDate = fixToISODate(product.entryDate);

        setForm({
          name: product.name,
          details: product.details || "",
          price: product.price.toString(),
          stock: product.stock.toString(),
          entryDate: cleanedDate,
          imageUrl: product.imageUrl || "",
        });

        setOriginalProduct(product);
        if (product.imageUrl) setImagePreview(product.imageUrl);
      } catch (err) {
        await showLumina("error", "Error", "No se pudo cargar el producto");
        navigate("/products/list");
      }
    };
    if (id) fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageError("");
    setImageFile(null);
    setImagePreview(null);

    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp"];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      setImageError("Tipo de imagen no válido.");
      return;
    }

    if (file.size > maxSize) {
      setImageError("La imagen excede el tamaño permitido (máx 5MB).");
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result);
    reader.readAsDataURL(file);
  };

  const validateInputs = async () => {
    const { name, details, price, stock, entryDate } = form;

    if (!name.trim() || name.length < 3) {
      await showLumina("error", "Nombre inválido", "Debe tener al menos 3 caracteres.");
      return false;
    }

    if (details.length > 300) {
      await showLumina("error", "Detalles demasiado largos", "Máximo 300 caracteres.");
      return false;
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0 || parsedPrice > 999999.99) {
      await showLumina("error", "Precio inválido", "Debe ser mayor a 0 y menor a 1,000,000.");
      return false;
    }

    if (!/^\d+(\.\d{1,2})?$/.test(price)) {
      await showLumina("error", "Formato de precio", "Máximo 2 decimales permitidos.");
      return false;
    }

    const parsedStock = parseInt(stock, 10);
    if (isNaN(parsedStock) || parsedStock < 0 || parsedStock > 999999) {
      await showLumina("error", "Stock inválido", "Debe ser un número entero entre 0 y 999999.");
      return false;
    }

    if (!/^\d+$/.test(stock)) {
      await showLumina("error", "Formato de stock", "No se permiten decimales.");
      return false;
    }

    const selectedDate = new Date(entryDate);
    const today = new Date();
    const minDate = new Date(getMinDate());

    if (selectedDate > today) {
      await showLumina("error", "Fecha inválida", "No puede ser futura.");
      return false;
    }

    if (selectedDate < minDate) {
      await showLumina("error", "Fecha inválida", "No puede tener más de 1 año.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!await validateInputs()) return;

    if (!originalProduct) {
      await showLumina("error", "Error", "Producto original no cargado.");
      return;
    }

    const updatedProduct = {
      ...originalProduct,
      name: form.name.trim(),
      details: form.details.trim(),
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      entryDate: form.entryDate,
      imageUrl: form.imageUrl,
    };

    try {
      await updateProductWithImageFlow(parseInt(id, 10), updatedProduct, imageFile);
      await showLumina("success", "¡Éxito!", "Producto actualizado correctamente.");
      navigate("/products/list");
    } catch (err) {
      console.error(err);
      await showLumina("error", "Error", "No se pudo actualizar el producto.");
    }
  };

  const handleCancel = () => navigate("/products/list");

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Editar Producto</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Nombre */}
                  <div className="mb-3">
                    <label className="form-label">Nombre del Producto</label>
                    <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                  </div>

                  {/* Detalles */}
                  <div className="mb-3">
                    <label className="form-label">Detalles</label>
                    <textarea className="form-control" name="details" value={form.details} onChange={handleChange} maxLength="300" />
                  </div>

                  {/* Precio */}
                  <div className="mb-3">
                    <label className="form-label">Precio</label>
                    <input type="number" className="form-control" name="price" value={form.price} onChange={handleChange} required step="0.01" min="0" max="999999.99" />
                  </div>

                  {/* Stock */}
                  <div className="mb-3">
                    <label className="form-label">Cantidad en stock</label>
                    <input type="number" className="form-control" name="stock" value={form.stock} onChange={handleChange} required min="0" max="999999" step="1" />
                  </div>

                  {/* Fecha */}
                  <div className="mb-3">
                    <label className="form-label">Fecha de Ingreso</label>
                    <input type="date" className="form-control" name="entryDate" value={form.entryDate} onChange={handleChange} required min={getMinDate()} max={getTodayDate()} />
                  </div>

                  {/* Imagen */}
                  <div className="mb-3">
                    <label className="form-label">Imagen del Producto</label>
                    <input type="file" className="form-control" accept="image/*" onChange={handleFileChange} ref={fileInputRef} />
                    {imageError && <div className="alert alert-danger mt-2">{imageError}</div>}
                    {imageFile && <div className="alert alert-success mt-2">Imagen seleccionada: {imageFile.name}</div>}
                    {imagePreview && <div className="mt-3 text-center"><img src={imagePreview} alt="Vista previa" className="img-fluid rounded shadow" style={{ maxHeight: "200px" }} /></div>}
                  </div>

                  {/* Botones */}
                  <div className="d-flex justify-content-between gap-2 mt-4">
                    <button type="submit" className="btn btn-primary w-100">Actualizar</button>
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

export default EditProducts;
