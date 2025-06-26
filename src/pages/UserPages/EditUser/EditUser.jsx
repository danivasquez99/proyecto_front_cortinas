import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DefaultLayout from '../../../components/templates/DefaultLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import { checkEmailExists, getUserById, updateUser, updateUserWithImage } from '../../../services/UserService';
import { getUser } from '../../../services/AuthenticationService';

const EditUser = () => {
  const navigate = useNavigate();
  const { idUser } = useParams();
  const currentUser = getUser();
  const isAdmin = currentUser?.role === 'admin';
  const [originalEmail, setOriginalEmail] = useState('');

  const [form, setForm] = useState({
    name: '',
    birthdate: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getUserById(Number(idUser));
        if (data) {
          setForm({
            name: data.name || '',
            birthdate: data.birthdate || '',
            email: data.email || '',
            password: '',
            confirmPassword: '',
            role: data.role || 'cliente'
          });
          setOriginalEmail(data.email || '');
          setPreviewUrl((data.urlProfilePicture || "") + `?v=${Date.now()}`);
        }
      } catch (error) {
        console.error("Error cargando el usuario:", error);
      }
    };

    if (idUser) {
      loadUser();
    }
  }, [idUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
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
    const file = e.target.files[0];
    setImageFile(file || null);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validación de edad mínima
    if (!isAtLeast15YearsOld(form.birthdate)) {
      Swal.fire('Error', 'El usuario debe tener al menos 15 años.', 'error');
      return;
    }

    // validación de correo unico o sin cambios
    const emailExists = await checkEmailExists(form.email);

    if (form.email !== originalEmail && emailExists) {
      Swal.fire('Error', 'El correo ya está registrado. Usa uno diferente.', 'error');
      return;
    }

    // validación de contraseñas
    if (form.password !== '') {
      if (form.password !== form.confirmPassword) {
        Swal.fire('Error', 'Las contraseñas no coinciden', 'error');
        return;
      }
    }

    const formatDate = (dateString) => {
      if (!dateString) return "";
      return dateString.slice(0, 10);
    };

    const userData = {
      idUser: Number(idUser),
      name: form.name,
      email: form.email,
      birthdate: formatDate(form.birthdate),
      role: form.role
    };

    if (form.password !== '') {
      userData.password = form.password;
    }

    try {
      if (imageFile) {
        const success = await updateUserWithImage(userData, imageFile);
        const updatedUser = await getUserById(userData.idUser);
        if (updatedUser) {
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
        if (!success) return;
      } else {
        await updateUser(userData);
      }

      navigate("/users/list");
      window.location.reload();
    } catch (error) {
      console.error("Error actualizando el usuario:", error);
    }
  };


  const handleCancel = () => {
    navigate("/users/list");
  };

  return (
    <DefaultLayout>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-10 col-md-6">
            <div className="card shadow-sm mx-auto">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Editar usuario</h2>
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
                      max={getMaxBirthdate()}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {isAdmin && (
                    <div className="mb-3">
                      <label className="form-label">Rol</label>
                      <select
                        name="role"
                        className="form-control"
                        value={form.role}
                        onChange={handleChange}
                      >
                        <option value="admin">Administrador</option>
                        <option value="cliente">Cliente</option>
                      </select>
                    </div>
                  )}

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
                      placeholder="Dejar en blanco para mantener la actual"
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
                      placeholder="Repite la nueva contraseña si la cambiaste"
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

export default EditUser;
