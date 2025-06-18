// UserService.ts
// @ts-ignore
import axiosInstance from "./Axios_Instance";
import Swal from "sweetalert2";

// Define el tipo de usuario (adáptalo si tienes uno en tu backend o modelo TypeScript)
export interface User {
    idUser?: number;
    name: string;
    birthdate: string; // podría ser Date si lo manejas como objeto
    email: string;
    password: string;
    urlProfilePicture?: string;
    role?: string;
    isActive?: boolean;
}

const USER_API_BASE_URL = "/users";

export const addUserService = async (user: User): Promise<any> => {
    try {
        const response = await axiosInstance.post(`${USER_API_BASE_URL}/insert`, user);

        if (response.status === 200) {
            Swal.fire({
                icon: "success",
                title: "Usuario Registrado!",
                text: "Se ha registrado el usuario correctamente.",
                confirmButtonColor: "#7066e0",
            });
            return response.data;
        } else {
            throw new Error(response.statusText);
        }
    } catch (error) {
        console.error("Error en la solicitud fn addUserService: ", error);
        throw error;
    }
};

export const deleteUserService = (id: number): Promise<boolean> => {
    return new Promise(async (resolve, reject) => {
        try {
            let confirm = await Swal.fire({
                title: "¿Estás seguro?",
                text: "¿Estás de acuerdo en eliminar a este usuario?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Sí, eliminar",
                cancelButtonText: "No, cancelar",
                confirmButtonColor: "#7066e0",
                cancelButtonColor: "#d33",
                allowOutsideClick: false,
            });

            if (confirm.isConfirmed) {
                const response = await axiosInstance.delete(`${USER_API_BASE_URL}/delete?userId=${id}`);

                if (response.status === 200) {
                    Swal.fire({
                        icon: "success",
                        title: "Usuario eliminado!",
                        text: "Se ha eliminado el usuario correctamente.",
                        confirmButtonColor: "#7066e0",
                    });
                    resolve(true);
                    return;
                } else {
                    throw new Error(response.statusText);
                }
            }
            resolve(false);
        } catch (error) {
            console.error("Error en la solicitud fn deleteUserService: ", error);
            reject(error);
        }
    });
};

export const updateUserService = async (id: number, userDetails: User): Promise<any> => {
    try {
        let confirm = await Swal.fire({
            title: "Modificar usuario?",
            icon: "warning",
            showCancelButton: true,
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#7066e0",
            cancelButtonColor: "#d33",
            allowOutsideClick: false,
        });

        if (confirm.isConfirmed) {
            userDetails.idUser = id;
            const response = await axiosInstance.put(`${USER_API_BASE_URL}/update`, userDetails);

            if (response.status === 200) {
                Swal.fire({
                    icon: "success",
                    title: "Usuario Modificado!",
                    text: "Se ha modificado el usuario correctamente.",
                    confirmButtonColor: "#7066e0",
                });
                return response.data;
            } else {
                throw new Error(response.statusText);
            }
        }
    } catch (error) {
        console.error("Error en la solicitud fn updateUserService: ", error);
        throw error;
    }
};

export const getUsersService = async (
    page: number = 0,
    size: number = 10
): Promise<{ content: User[]; totalPages: number; totalElements: number }> => {
    try {
        const response = await axiosInstance.get(`${USER_API_BASE_URL}/list`, {
            params: { page, size }
        });
        return response.data || { content: [], totalPages: 0, totalElements: 0 };
    } catch (error) {
        console.error("Error al obtener la lista de usuarios:", error);
        throw error;
    }
};

export const getUserByIdService = async (id: number): Promise<User> => {
    try {
        const response = await axiosInstance.get(`${USER_API_BASE_URL}/getById?userId=${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener el usuario por ID:", error);
        throw error;
    }
};

export const getUserList = async (): Promise<User[]> => {
    try {
        const response = await axiosInstance.get(`${USER_API_BASE_URL}/list`);
        return response.data || [];
    } catch (error) {
        console.error("Error al obtener la lista de usuarios:", error);
        throw error;
    }
};

