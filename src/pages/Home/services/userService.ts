// Define a type for the User object
export type User = {
  idUser: number;
  name: string;
  birthdate: string;
  email: string;
  password: string;
  urlProfilePicture: string;
  role: string;
  isActive: number;
  creationDate: string;
};

// Fetch all users
export const fetchUsers = async (): Promise<User[]> => {
  const API_URL = "http://localhost:8080/users/list"; // Update this URL if needed

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener usuarios");
    const data = await response.json();
    return data.data; // Assuming your API returns an object with a `data` field
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
    return [];
  }
};

// Fetch a user by ID
export const fetchUserById = async (userId: number): Promise<User | null> => {
  const API_URL = `http://localhost:8080/users/getById?userId=${userId}`;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener el usuario");
    return await response.json();
  } catch (error) {
    console.error("Error al cargar el usuario:", error);
    return null;
  }
}; 

// Create a new user
export const createUser = async (user: User): Promise<User> => {
  const API_URL = "http://localhost:8080/users/insert";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!response.ok) throw new Error("Error al crear usuario");
    return await response.json();
  } catch (error) {
    console.error("Error al crear el usuario:", error);
    throw error;
  }
};

// Update an existing user
export const updateUser = async (user: User): Promise<User> => {
  const API_URL = "http://localhost:8080/users/edit";

  try {
    const response = await fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (!response.ok) throw new Error("Error al actualizar el usuario");
    return await response.json();
  } catch (error) {
    console.error("Error al actualizar el usuario:", error);
    throw error;
  }
};

// Delete a user by ID
export const deleteUser = async (userId: number): Promise<void> => {
  const API_URL = `http://localhost:8080/users/delete?userId=${userId}`;

  try {
    const response = await fetch(API_URL, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Error al eliminar el usuario");
  } catch (error) {
    console.error("Error al eliminar el usuario:", error);
  }
};
