// src/pages/EditProducts/EditProducts.jsx
import React, { useEffect, useState, useRef } from 'react'; // Añadir useRef
import { useParams, useNavigate } from 'react-router-dom';
import DefaultLayout from '../../components/templates/DefaultLayout';
import { getProductById, updateProduct, updateProductWithImage } from '../../services/productService';
import 'bootstrap/dist/css/bootstrap.min.css';

const EditProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const fileInputRef = useRef(null); // Referencia para el input de archivo

  const isoToFormDate = (isoDate) => {
    if (!isoDate) return getTodayDate();
    const date = new Date(isoDate);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };


  const getTodayDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const getMinDate = () => {
    const today = new Date();
    const oneYearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
    return oneYearAgo.toISOString().split('T')[0];
  };

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    description: '',
    entryDate: getTodayDate(),
  });

  const [imageFile, setImageFile] = useState(null);
  const [imageError, setImageError] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  const formatDateToDMY = (dateStr) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year}`;
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const product = await getProductById(id);
        setForm({
          name: product.name || '',
          description: product.description || '',
          price: product.price || '',
          stock: product.stock || '',
          description: product.description || '',
          entryDate: isoToFormDate(product.entryDate)
        });
        if (product.imageUrl) {
          setImagePreview(product.imageUrl);
        }
      } catch (err) {
        console.error('Error al cargar producto:', err);
        navigate('/products/list');
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageError('');
    setImagePreview(null);
    setImageFile(null); // Resetear siempre el archivo primero

    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp'];
    const maxSize = 5 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      setImageError('Tipo de imagen no válido.');
      return;
    }

    if (file.size > maxSize) {
      setImageError('La imagen excede el tamaño permitido.');
      return;
    }

    if (!validTypes.includes(file.type)) {
      setImageError('Tipo de imagen no válido.');
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Resetear input
      }
      return;
    }

    if (file.size > maxSize) {
      setImageError('La imagen excede el tamaño permitido.');
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Resetear input
      }
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const selectedDate = new Date(form.entryDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (selectedDate > today) {
      alert('La fecha no puede ser futura.');
      return;
    }

    const data = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
    };

    try {
      if (imageFile) {
        await updateProductWithImage(id, data, imageFile);
      } else {
        await updateProduct(id, data);
      }
      navigate('/products/list');
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    navigate('/products/list');
  };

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

                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Nombre del Producto</label>
                    <input type="text" className="form-control" id="name" name="name" value={form.name} onChange={handleChange} required />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">Detalles</label>
                    <input type="text" className="form-control" id="description" name="description" value={form.description} onChange={handleChange} />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">Precio</label>
                    <input type="number" className="form-control" id="price" name="price" value={form.price} onChange={handleChange} required />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="stock" className="form-label">Cantidad en stock</label>
                    <input type="number" className="form-control" id="stock" name="stock" value={form.stock} onChange={handleChange} />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="entryDate" className="form-label">Fecha de Ingreso</label>
                    <input type="date" className="form-control" id="entryDate" name="entryDate" value={form.entryDate} onChange={handleChange} min={getMinDate()} max={getTodayDate()} required />
                    <div className="form-text">Solo se permiten fechas desde hace un año hasta hoy.</div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">Imagen del Producto</label>
                    <input type="file" className="form-control" id="image" name="image" accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/bmp" onChange={handleFileChange} ref={fileInputRef} />
                    {imageError && <div className="alert alert-danger mt-2 py-2">{imageError}</div>}
                    {imageFile && !imageError && <div className="alert alert-success mt-2 py-2">Imagen seleccionada: {imageFile.name}</div>}
                    {imagePreview && !imageError && (
                      <div className="mt-3">
                        <label className="form-label">Vista previa:</label>
                        <div className="border rounded p-2 bg-light">
                          <img src={imagePreview} alt="Vista previa del producto" className="img-fluid rounded shadow-sm" style={{ maxHeight: '200px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                      </div>
                    )}
                  </div>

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
