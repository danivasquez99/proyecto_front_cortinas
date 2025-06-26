import axios from 'axios';

const API_URL = 'http://localhost:8080/api/authentication';

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    const data = response.data;

    const user = {
      id: data.id,
      name: data.name,
      email: data.email,
      urlProfilePicture: data.urlProfilePicture || "",
    };

    // Guardar token y user en localStorage
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(user));

    return data;
  } catch (error) {
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const isLoggedIn = () => {
  return !!localStorage.getItem('token');
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};