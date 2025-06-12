import { Role } from "./Role";
export interface User {
    idUser?: number;
    name: string;
    birthdate: string;
    email: string;
    password?: string; // opcional para seguridad
    urlProfilePicture: string;
    isActive: '1' | '0';
    createdAt: string;
    roles: Role[]; // relaciones con roles
}

export interface UserFormData {
    name: string;
    birthdate: string;
    email: string;
    password: string;
}

export interface UserWithImageRequest {
    userData: UserFormData;
    imageFile: File;
}