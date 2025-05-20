import { Role } from "./Role";
export interface User {
    idUser: number;
    name: string;
    birthdate: string;
    email: string;
    password?: string; // opcional para seguridad
    urlProfilePicture: string;
    isActive: '1' | '0';
    creationDate: string;
    roles: Role[]; // relaciones con roles
}
