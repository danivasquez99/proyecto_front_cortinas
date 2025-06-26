import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import { checkEmailExists, createUser, createUserWithImage } from '../../../services/UserService';
import Swal from 'sweetalert2';

const CreateUser = () => {
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [form, setForm] = useState({
    name: '',
    birthdate: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const isAtLeast15YearsOld = (birthdate) => {
    const birthYear = new Date(birthdate).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear >= 15;
  };

  const getMaxBirthdate = () => {
    const today = new Date();
    today.setFullYear(today.getFullYear() - 15);
    return today.toISOString().split("T")[0];
  };


  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl('');
    }
  };

  const handleClear = () => {
    setForm({
      name: '',
      birthdate: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setImageFile(null);
    setPreviewUrl('');
  };

  const handleCancel = () => {
    navigate('/users/list');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validacion de edad mínima
    if (!isAtLeast15YearsOld(form.birthdate)) {
      Swal.fire('Error', 'El usuario debe tener al menos 15 años.', 'error');
      return;
    }

    // Validacion de correo único
    const emailExists = await checkEmailExists(form.email);
    if (emailExists) {
      Swal.fire('Error', 'El correo ingresado ya está registrado. Por favor usar un correo diferente.', 'error');
      return;
    }

    // Validacion de contraseña
    if (form.password !== form.confirmPassword) {
      Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
      return;
    }

    const userData = {
      name: form.name,
      birthdate: form.birthdate,
      email: form.email,
      password: form.password,
    };

    try {
      if (imageFile) {
        const success = await createUserWithImage(userData, imageFile);
        if (!success) return;
      } else {
        await createUser(userData);
      }

      // Limpiar formulario
      handleClear();
      navigate("/users/list");
    } catch (error) {
      console.error(error);
    }
  };


  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Registrar nuevo usuario</h2>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label">Nombre completo</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Fecha de nacimiento</label>
                    <input
                      type="date"
                      name="birthdate"
                      className="form-control"
                      value={form.birthdate}
                      onChange={handleChange}
                      max={getMaxBirthdate()}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Correo Electrónico</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Contraseña</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Confirmar Contraseña</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="image" className="form-label">Foto de perfil</label>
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
                        style={{ width: '100%', maxHeight: '200px', objectFit: 'contain', borderRadius: '8px' }}
                      />
                    )}
                  </div>

                  <div className="d-flex justify-content-between gap-2 mt-4">
                    <button type="button" onClick={handleClear} className="btn btn-warning w-100">Limpiar</button>
                    <button type="button" onClick={handleCancel} className="btn btn-secondary w-100">Cancelar</button>
                    <button type="submit" className="btn btn-primary w-100">Guardar</button>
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

export default CreateUser;
